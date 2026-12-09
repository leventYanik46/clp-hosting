#!/usr/bin/env python3
"""Remove embedded metadata (EXIF, XMP, IPTC, C2PA, comments) from site images.

Usage:
  python3 scripts/strip-image-metadata.py --check            # report only, exit 1 if anything is found
  python3 scripts/strip-image-metadata.py                    # clean every image that carries a provenance label
  python3 scripts/strip-image-metadata.py --all FILE [...]   # clean these files whatever they carry

Only metadata blocks are removed; the picture data is copied byte for byte (no
re-encoding, no quality loss) and the colour profile is kept. This does not touch
anything stored in the pixels themselves.

A JPEG whose EXIF says "rotate me" is skipped and reported, because dropping that
tag would turn the picture on its side.
"""
import os
import re
import struct
import sys

ROOTS = ['src/assets', 'public']
EXTENSIONS = ('.jpg', '.jpeg', '.png', '.webp')

# Text that image tools write into metadata to label generated or edited pictures.
LABELS = re.compile(
    rb'Made with Google AI|trainedAlgorithmicMedia|c2pa|jumbf|contentauth|SynthID|'
    rb'Gemini|Google Imagen|Imagen [0-9]|OpenAI|DALL.?E|ChatGPT|Midjourney|Stable ?Diffusion|Firefly|'
    rb'AI.generated|GenAI|generative',
    re.I,
)

JPEG_KEEP = {0xE0, 0xE2, 0xEE}  # JFIF header, ICC colour profile, Adobe colour transform
PNG_DROP = {b'tEXt', b'zTXt', b'iTXt', b'eXIf', b'caBX', b'tIME'}
WEBP_DROP = {b'EXIF', b'XMP ', b'C2PA'}


def jpeg_parts(data):
    """Yield (marker, payload, raw) for header segments, then (None, None, rest)."""
    i = 2
    while i + 4 <= len(data) and data[i] == 0xFF and data[i + 1] != 0xDA:
        length = struct.unpack('>H', data[i + 2 : i + 4])[0]
        yield data[i + 1], data[i + 4 : i + 2 + length], data[i : i + 2 + length]
        i += 2 + length
    yield None, None, data[i:]


def jpeg_is_meta(marker):
    return (0xE0 <= marker <= 0xEF or marker == 0xFE) and marker not in JPEG_KEEP


def jpeg_orientation(payload):
    if not payload.startswith(b'Exif\x00\x00'):
        return 1
    tiff = payload[6:]
    order = '<' if tiff[:2] == b'II' else '>'
    try:
        offset = struct.unpack(order + 'I', tiff[4:8])[0]
        count = struct.unpack(order + 'H', tiff[offset : offset + 2])[0]
        for n in range(count):
            entry = tiff[offset + 2 + 12 * n : offset + 14 + 12 * n]
            if struct.unpack(order + 'H', entry[:2])[0] == 0x0112:
                return struct.unpack(order + 'H', entry[8:10])[0]
    except struct.error:
        pass
    return 1


def png_chunks(data):
    i = 8
    while i + 8 <= len(data):
        length = struct.unpack('>I', data[i : i + 4])[0]
        yield data[i + 4 : i + 8], data[i + 8 : i + 8 + length], data[i : i + 12 + length]
        i += 12 + length


def webp_chunks(data):
    i = 12
    while i + 8 <= len(data):
        length = struct.unpack('<I', data[i + 4 : i + 8])[0]
        end = i + 8 + length + (length & 1)
        yield data[i : i + 4], data[i + 8 : i + 8 + length], data[i:end]
        i = end


def inspect(data):
    """Return (metadata bytes, cleaned file bytes or None when unsafe/unknown)."""
    if data[:2] == b'\xff\xd8':
        meta, out, safe = [], [data[:2]], True
        for marker, payload, raw in jpeg_parts(data):
            if marker is not None and jpeg_is_meta(marker):
                meta.append(payload)
                if marker == 0xE1 and jpeg_orientation(payload) not in (0, 1):
                    safe = False
            else:
                out.append(raw)
        return b''.join(meta), b''.join(out) if safe else None
    if data[:8] == b'\x89PNG\r\n\x1a\n':
        meta, out = [], [data[:8]]
        for kind, payload, raw in png_chunks(data):
            if kind in PNG_DROP:
                meta.append(payload)
            else:
                out.append(raw)
        return b''.join(meta), b''.join(out)
    if data[:4] == b'RIFF' and data[8:12] == b'WEBP':
        meta, body = [], []
        for kind, payload, raw in webp_chunks(data):
            if kind in WEBP_DROP:
                meta.append(payload)
                continue
            if kind == b'VP8X':  # clear the "has EXIF" (0x08) and "has XMP" (0x04) flags
                raw = raw[:8] + bytes([raw[8] & ~0x0C]) + raw[9:]
            body.append(raw)
        joined = b'WEBP' + b''.join(body)
        return b''.join(meta), b'RIFF' + struct.pack('<I', len(joined)) + joined
    return b'', None


def site_images():
    for root in ROOTS:
        for folder, _, names in os.walk(root):
            for name in sorted(names):
                if name.lower().endswith(EXTENSIONS):
                    yield os.path.join(folder, name)


def main():
    args = sys.argv[1:]
    check = '--check' in args
    everything = '--all' in args
    files = [a for a in args if not a.startswith('--')] or list(site_images())

    found = cleaned = skipped = 0
    for path in files:
        with open(path, 'rb') as handle:
            data = handle.read()
        meta, stripped = inspect(data)
        labels = sorted({m.decode('latin1').lower() for m in LABELS.findall(meta)})
        if not labels and not (everything and meta):
            continue
        found += 1
        note = ', '.join(labels) or 'metadata'
        if check:
            print(f'FOUND    {path}: {note}')
        elif stripped is None:
            skipped += 1
            print(f'SKIPPED  {path}: {note} (rotation tag or unknown format; fix by hand)')
        else:
            with open(path, 'wb') as handle:
                handle.write(stripped)
            cleaned += 1
            print(f'CLEANED  {path}: {note} ({len(data) - len(stripped)} bytes removed)')

    print(f'{len(files)} images checked, {found} with labels, {cleaned} cleaned, {skipped} skipped')
    return 1 if (check and found) or skipped else 0


if __name__ == '__main__':
    sys.exit(main())
