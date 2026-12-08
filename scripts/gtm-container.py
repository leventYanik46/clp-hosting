# Generates docs/gtm/GTM-MXMW5HZZ-clean-container.json, the Tag Manager import file. Run: python3 scripts/gtm-container.py
import json
A="0";C="0"
def T(k,v): return {"type":"TEMPLATE","key":k,"value":v}
def B(k,v): return {"type":"BOOLEAN","key":k,"value":"true" if v else "false"}
def table(key,rows): return {"type":"LIST","key":key,"list":[{"type":"MAP","map":[T("parameter",p),T("parameterValue",v)]} for p,v in rows]}
INIT="2147479573"; ALL="2147479553"
# event name -> (folder, parameters, note)
EVENTS=[
 ("contact_form_submitted","Leads",["lead_id","form_page"],"A contact form the server accepted. Sent once, on the confirmation page. Mark as a key event in GA4."),
 ("phone_call_click","Leads",["phone_number","click_location"],"Click on any phone number link."),
 ("whatsapp_click","Leads",["click_location"],"Click on any WhatsApp chat link (chat bubble, attorney pages, contact page)."),
 ("email_click","Leads",["email_address","click_location"],"Click on an email address of the firm."),
 ("appointment_booking_click","Leads",["booking_calendar","click_location"],"Click that opens a Google Calendar booking page. booking_calendar: cagatay, sena, firm_general."),
 ("evaluation_questionnaire_click","Leads",["questionnaire","click_location"],"Click that opens a visa questionnaire (Google Form) on the Free Evaluation page. questionnaire: eb1, eb2, o1, e1_e2."),
 ("contact_form_started","Engagement",["form_page"],"First click or tab into a contact form field, once per page."),
 ("contact_form_error","Engagement",["error_type"],"The form was not sent. error_type: invalid_input, not_sent, network."),
 ("cta_click","Engagement",["cta_destination","cta_text","click_location"],"Click on a button or link to the Contact, Schedule or Free Evaluation page. cta_destination: contact, schedule, evaluations."),
 ("map_directions_click","Engagement",["click_location"],"Click on a Google Maps link for an office."),
 ("google_reviews_click","Engagement",["click_location"],"Click on 'Read more testimonials' (Google reviews)."),
 ("social_profile_click","Engagement",["social_network","click_location"],"Click on the firm's Facebook, Instagram or LinkedIn."),
 ("site_search","Engagement",["search_term","search_results"],"Site search, sent once the visitor stops typing for 1.5 s."),
 ("language_switch","Engagement",["language_from","language_to"],"Language picked in the header menu."),
 ("content_share","Engagement",["share_method"],"Share button on a blog post or event."),
]
PAGE=["page_language","page_type","content_group","practice_area","service","article_category","article_published"]
params=sorted({p for e in EVENTS for p in e[2]})
variables=[];triggers=[];tags=[];folders=[]
def folder(name):
    fid=str(len(folders)+1); folders.append({"accountId":A,"containerId":C,"folderId":fid,"name":name,"fingerprint":"0"}); return fid
F={n:folder(n) for n in ["GA4","GA4 - Leads","GA4 - Engagement","Google Ads","Variables - page","Variables - event","Triggers"]}
def var(name,typ,prm,fold):
    variables.append({"accountId":A,"containerId":C,"variableId":str(len(variables)+1),"name":name,"type":typ,"parameter":prm,"fingerprint":"0","parentFolderId":F[fold],"formatValue":{}})
var("GA4 Measurement ID","c",[T("value","G-7YV9JCGHPY")],"Variables - page")
def dlv(k,fold): var("DLV - "+k,"v",[{"type":"INTEGER","key":"dataLayerVersion","value":"2"},B("setDefaultValue",False),T("name",k)],fold)
for k in PAGE: dlv(k,"Variables - page")
for k in params: dlv(k,"Variables - event")
trig={}
for ev,_,_,_ in EVENTS:
    tid=str(len(triggers)+100)
    triggers.append({"accountId":A,"containerId":C,"triggerId":tid,"name":"Event - "+ev,"type":"CUSTOM_EVENT",
      "customEventFilter":[{"type":"EQUALS","parameter":[T("arg0","{{_event}}"),T("arg1",ev)]}],"fingerprint":"0","parentFolderId":F["Triggers"]})
    trig[ev]=tid
def tag(name,typ,prm,firing,notes,fold,paused=False):
    t={"accountId":A,"containerId":C,"tagId":str(len(tags)+1),"name":name,"type":typ,"parameter":prm,"fingerprint":"0",
       "firingTriggerId":firing,"tagFiringOption":"ONCE_PER_EVENT","monitoringMetadata":{"type":"MAP"},
       "consentSettings":{"consentStatus":"NOT_SET"},"notes":notes,"parentFolderId":F[fold]}
    if paused: t["paused"]=True
    tags.append(t)
tag("GA4 - Google tag","googtag",[T("tagId","{{GA4 Measurement ID}}"),
    table("configSettingsTable",[("content_group","{{DLV - content_group}}")]),
    table("eventSettingsTable",[(k,"{{DLV - "+k+"}}") for k in PAGE if k!="content_group"])],
    [INIT],"Loads GA4 on every page. The website does not load GA4 itself: this tag is the only source of GA4 data. Page details ride on every event.","GA4")
for ev,group,prm,note in EVENTS:
    tag(f"GA4 - {group[:-1] if group=='Leads' else group} - {ev}","gaawe",[B("sendEcommerceData",False),B("enhancedUserId",False),
        table("eventSettingsTable",[(p,"{{DLV - "+p+"}}") for p in prm]),T("eventName",ev),T("measurementIdOverride","{{GA4 Measurement ID}}")],
        [trig[ev]],note,"GA4 - "+group)
ADS="Google Ads conversion. Checked 2026-12-08: Google Ads imports nothing from GA4, so this tag is the only source of this conversion. Do not also import the matching GA4 key event into Google Ads, or it is counted twice. Label carried over from container version 15."
tag("Google Ads - Conversion Linker","gclidw",[B("enableCrossDomain",False),B("enableUrlPassthrough",False),B("enableCookieOverrides",False)],[ALL],
    "Keeps the Google Ads click id (gclid) so the conversion tags below can credit the ad.","Google Ads")
for name,label,ev in [("Contact form","GUCDCMr_2N8aEMTlpds-","contact_form_submitted"),("Phone click","XIb3CL6L598aEMTlpds-","phone_call_click"),
                      ("WhatsApp click","3j__CLfk2d8aEMTlpds-","whatsapp_click"),("Appointment booking","WqDUCKGS2d8aEMTlpds-","appointment_booking_click")]:
    tag("Google Ads - Conversion - "+name,"awct",[B("enableNewCustomerReporting",False),B("enableConversionLinker",True),B("enableProductReporting",False),
        T("conversionCookiePrefix","_gcl"),B("enableShippingData",False),T("conversionId","16834458308"),T("conversionLabel",label),B("rdp",False)],
        [trig[ev]],ADS,"Google Ads")
builtins=[("PAGE_URL","Page URL"),("PAGE_HOSTNAME","Page Hostname"),("PAGE_PATH","Page Path"),("REFERRER","Referrer"),("EVENT","Event"),
 ("CLICK_ELEMENT","Click Element"),("CLICK_CLASSES","Click Classes"),("CLICK_ID","Click ID"),("CLICK_TARGET","Click Target"),("CLICK_URL","Click URL"),("CLICK_TEXT","Click Text")]
doc={"exportFormatVersion":2,"exportTime":"2026-12-08 12:00:00","containerVersion":{
 "path":f"accounts/{A}/containers/{C}/versions/0","accountId":A,"containerId":C,"containerVersionId":"0",
 "container":{"path":f"accounts/{A}/containers/{C}","accountId":A,"containerId":C,"name":"capitollawpartners.com","publicId":"GTM-MXMW5HZZ","usageContext":["WEB"],"fingerprint":"0"},
 "tag":tags,"trigger":triggers,"variable":variables,"folder":folders,
 "builtInVariable":[{"accountId":A,"containerId":C,"type":t,"name":n} for t,n in builtins],"fingerprint":"0"}}
json.dump(doc,open("docs/gtm/GTM-MXMW5HZZ-clean-container.json","w"),indent=2)
print(len(tags),"tags,",len(triggers),"triggers,",len(variables),"variables,",len(folders),"folders")
for t in tags: print(("  [paused] " if t.get("paused") else "  ")+t["name"])
