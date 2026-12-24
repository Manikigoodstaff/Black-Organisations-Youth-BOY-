import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, Pressable, View } from "react-native";

type ReportStatus = "Unverified" | "Verified" | "Official response" | "Resolved";
type Report = { id:number; title:string; category:string; ward:string; place:string; status:ReportStatus; detail:string };
type Project = { id:number; name:string; area:string; progress:number; note:string };
type Stakeholder = { id:number; name:string; role:string; area:string };

const initialReports:Report[] = [
  {id:1,title:"Electricity cable theft",category:"Electricity",ward:"Ward 29",place:"Small Farm, Evaton",status:"Unverified",detail:"Community report: cable theft has affected electricity supply in the area."},
  {id:2,title:"Streetlight not working",category:"Streetlights",ward:"Ward 02",place:"Between Hostel 5 Block A and B, Masoheng",status:"Verified",detail:"Streetlight reported as faulty. Location requires municipal follow-up."},
  {id:3,title:"Stormwater drainage concern",category:"Stormwater",ward:"Zone 7",place:"Sebokeng",status:"Unverified",detail:"Community concern about flooding during heavy rainfall."}
];
const initialProjects:Project[] = [
  {id:1,name:"Sebokeng Integrated Water & Infrastructure Development Project",area:"Emfuleni / Sedibeng",progress:10,note:"Planning, stakeholder engagement and technical assessment."},
  {id:2,name:"Peace Heights Community Centre support",area:"Masoheng, Ward 02",progress:15,note:"Community facility coordination and basic services follow-up."}
];
const roles = ["National Admin","Provincial Admin","Regional Coordinator","Municipal Coordinator","Ward Coordinator","Community Reporter","CSO / NGO Partner","Read-only Oversight"];
const categories = ["Water","Electricity","Sanitation","Roads","Stormwater","Waste removal","Streetlights","Other"];
const statuses:ReportStatus[] = ["Unverified","Verified","Official response","Resolved"];

export default function App() {
  const [tab,setTab] = useState("Dashboard");
  const [reports,setReports] = useState<Report[]>(initialReports);
  const [projects,setProjects] = useState<Project[]>(initialProjects);
  const [stakeholders,setStakeholders] = useState<Stakeholder[]>([]);
  const [title,setTitle] = useState("");
  const [category,setCategory] = useState("Water");
  const [ward,setWard] = useState("");
  const [place,setPlace] = useState("");
  const [detail,setDetail] = useState("");
  const [person,setPerson] = useState("");
  const [role,setRole] = useState("Community Reporter");
  const [area,setArea] = useState("Emfuleni, Sedibeng");
  const [notice,setNotice] = useState("Demo workspace: entries are stored only in this app session.");
  const counts = useMemo(()=>({total:reports.length,unverified:reports.filter(x=>x.status==="Unverified").length,verified:reports.filter(x=>x.status==="Verified").length,resolved:reports.filter(x=>x.status==="Resolved").length}),[reports]);
  const addReport = () => {
    if (!title.trim() || !ward.trim() || !place.trim() || !detail.trim()) { setNotice("Complete the issue, ward, location and description before submitting."); return; }
    setReports([{id:Date.now(),title:title.trim(),category,ward:ward.trim(),place:place.trim(),status:"Unverified",detail:detail.trim()},...reports]);
    setTitle(""); setWard(""); setPlace(""); setDetail(""); setNotice("Community report added as Unverified. Verification is still required."); setTab("Reports");
  };
  const addStakeholder = () => {
    if (!person.trim()) { setNotice("Enter the stakeholder's name or organisation."); return; }
    setStakeholders([{id:Date.now(),name:person.trim(),role,area:area.trim()},...stakeholders]);
    setPerson(""); setNotice("Stakeholder added to this demo session."); setTab("Stakeholders");
  };
  const cycleStatus = (id:number) => setReports(old=>old.map(r=>r.id===id?{...r,status:statuses[(statuses.indexOf(r.status)+1)%statuses.length]}:r));
  const progressProject = (id:number) => setProjects(old=>old.map(p=>p.id===id?{...p,progress:Math.min(100,p.progress+10)}:p));
  const nav = ["Dashboard","Reports","Projects","Stakeholders"];
  const metric = (label:string,value:number,color:string) => <View style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricLabel}>{label}</Text><View style={[styles.metricLine,{backgroundColor:color}]} /></View>;
  const pill = (label:string,active:boolean,onPress:()=>void) => <Pressable onPress={onPress} style={[styles.pill,active&&styles.pillActive]}><Text style={[styles.pillText,active&&styles.pillTextActive]}>{label}</Text></Pressable>;
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor="#101D35" />
    <View style={styles.header}>
      <View style={styles.brandRow}><View style={styles.logo}><Text style={styles.logoText}>BOY</Text></View><View><Text style={styles.brand}>BOY GOVERNANCE</Text><Text style={styles.subBrand}>COMMUNITY MONITORING PLATFORM</Text></View></View>
      <Text style={styles.headerCaption}>National platform · Emfuleni & Sedibeng pilot</Text>
    </View>
    <View style={styles.nav}>{nav.map(n=>pill(n,tab===n,()=>setTab(n)))}</View>
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.eyebrow}>BLACK ORGANISATIONS YOUTH</Text>
      <Text style={styles.heading}>{tab==="Dashboard"?"Oversight dashboard":tab==="Reports"?"Service-delivery reports":tab==="Projects"?"Project monitoring":"Stakeholder directory"}</Text>
      <Text style={styles.intro}>Coordinate community evidence, monitor commitments and track progress across municipalities.</Text>
      {!!notice&&<Text style={styles.notice}>{notice}</Text>}
      {tab==="Dashboard"&&<>
        <View style={styles.metrics}>{metric("Total reports",counts.total,"#D6A84F")}{metric("Unverified",counts.unverified,"#C58B37")}{metric("Verified",counts.verified,"#438A76")}{metric("Resolved",counts.resolved,"#5179A8")}</View>
        <Text style={styles.sectionTitle}>Monitoring categories</Text>
        <View style={styles.categoryWrap}>{categories.map(c=><View key={c} style={styles.category}><Text style={styles.categoryText}>{c}</Text></View>)}</View>
        <Text style={styles.sectionTitle}>Recent community reports</Text>
        {reports.slice(0,3).map(r=><ReportCard key={r.id} report={r}/>)}
        <Text style={styles.sectionTitle}>Governance safeguards</Text>
        <View style={styles.panel}><Text style={styles.body}>• Reports begin as Unverified and require review.</Text><Text style={styles.body}>• Municipal stakeholders cannot alter BOY monitoring findings.</Text><Text style={styles.body}>• Public visibility should be limited to approved records.</Text><Text style={styles.body}>• Sensitive actions require role permissions and an audit trail.</Text></View>
      </>}
      {tab==="Reports"&&<>
        <View style={styles.panel}>
          <Text style={styles.sectionTitle}>Submit a community report</Text>
          <Field label="Issue title" value={title} onChange={setTitle} placeholder="e.g. Water interruption"/>
          <Text style={styles.fieldLabel}>Service category</Text><View style={styles.categoryWrap}>{categories.map(c=>pill(c,category===c,()=>setCategory(c)))}</View>
          <Field label="Ward / zone" value={ward} onChange={setWard} placeholder="e.g. Ward 29"/>
          <Field label="Specific location" value={place} onChange={setPlace} placeholder="Street, area or landmark"/>
          <Field label="Description and evidence summary" value={detail} onChange={setDetail} placeholder="Describe what happened, when observed and its community impact." multiline/>
          <Pressable style={styles.primaryButton} onPress={addReport}><Text style={styles.primaryText}>Submit report</Text></Pressable>
          <Text style={styles.small}>This prototype does not upload photos or send reports to a municipality.</Text>
        </View>
        <Text style={styles.sectionTitle}>All reports · {reports.length}</Text>
        {reports.map(r=><View key={r.id}><ReportCard report={r}/><Pressable style={styles.secondaryButton} onPress={()=>cycleStatus(r.id)}><Text style={styles.secondaryText}>Demo: advance status</Text></Pressable></View>)}
      </>}
      {tab==="Projects"&&<>
        <Text style={styles.small}>Project progress shown here is illustrative and must be updated against verified project evidence.</Text>
        {projects.map(p=><View key={p.id} style={styles.panel}><Text style={styles.cardTitle}>{p.name}</Text><Text style={styles.muted}>{p.area}</Text><View style={styles.progressTrack}><View style={[styles.progressFill,{width:p.progress+"%"}]}/></View><Text style={styles.progressText}>{p.progress}% recorded progress</Text><Text style={styles.body}>{p.note}</Text><Pressable style={styles.secondaryButton} onPress={()=>progressProject(p.id)}><Text style={styles.secondaryText}>Demo: add 10% progress</Text></Pressable></View>)}
      </>}
      {tab==="Stakeholders"&&<>
        <View style={styles.panel}><Text style={styles.sectionTitle}>Register stakeholder</Text><Field label="Name / organisation" value={person} onChange={setPerson} placeholder="Enter name or organisation"/><Text style={styles.fieldLabel}>Platform role</Text><View style={styles.categoryWrap}>{roles.map(r=>pill(r,role===r,()=>setRole(r)))}</View><Field label="Geographic scope" value={area} onChange={setArea} placeholder="e.g. Ward 02, Emfuleni"/><Pressable style={styles.primaryButton} onPress={addStakeholder}><Text style={styles.primaryText}>Add stakeholder</Text></Pressable></View>
        <Text style={styles.sectionTitle}>Registered in this session · {stakeholders.length}</Text>
        {stakeholders.map(s=><View key={s.id} style={styles.panel}><Text style={styles.cardTitle}>{s.name}</Text><Text style={styles.muted}>{s.role} · {s.area}</Text></View>)}
        <View style={styles.panel}><Text style={styles.sectionTitle}>Access principles</Text><Text style={styles.body}>Role-based access must restrict users to their authorised geography and organisation. Oversight viewers are read-only. Municipal users may submit responses but must not edit BOY findings.</Text></View>
      </>}
      <View style={styles.footer}><Text style={styles.footerTitle}>BOY · Accountability through community evidence</Text><Text style={styles.small}>Prototype v0.2 · Local demo data only · Not yet connected to a secure backend.</Text></View>
    </ScrollView>
  </SafeAreaView>;
}

function Field({label,value,onChange,placeholder,multiline=false}:{label:string;value:string;onChange:(v:string)=>void;placeholder:string;multiline?:boolean}) {
  return <View style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor="#8390A3" multiline={multiline} textAlignVertical={multiline?"top":"center"} style={[styles.input,multiline&&styles.textArea]}/></View>;
}
function ReportCard({report}:{report:Report}) {
  const statusColor = report.status==="Resolved"?"#DDF2E8":report.status==="Verified"?"#E5EEF9":report.status==="Official response"?"#F5EDD8":"#F8E9D8";
  return <View style={styles.panel}><View style={styles.cardTop}><Text style={styles.cardTitle}>{report.title}</Text><View style={[styles.status,{backgroundColor:statusColor}]}><Text style={styles.statusText}>{report.status}</Text></View></View><Text style={styles.muted}>{report.category} · {report.ward} · {report.place}</Text><Text style={styles.body}>{report.detail}</Text></View>;
}
const styles = StyleSheet.create({
 safe:{flex:1,backgroundColor:"#F3F5F8"},header:{backgroundColor:"#101D35",paddingHorizontal:18,paddingTop:14,paddingBottom:18},brandRow:{flexDirection:"row",alignItems:"center"},logo:{width:48,height:48,borderRadius:12,backgroundColor:"#D6A84F",alignItems:"center",justifyContent:"center",marginRight:12},logoText:{fontSize:18,fontWeight:"900",color:"#101D35"},brand:{fontSize:17,fontWeight:"900",letterSpacing:1.1,color:"#FFFFFF"},subBrand:{fontSize:9,letterSpacing:1.2,color:"#D6A84F",marginTop:3},headerCaption:{color:"#C7D0DE",fontSize:11,marginTop:12},nav:{flexDirection:"row",backgroundColor:"#FFFFFF",paddingHorizontal:8,paddingVertical:9,justifyContent:"space-around",borderBottomWidth:1,borderBottomColor:"#E1E6ED"},pill:{paddingHorizontal:10,paddingVertical:8,borderRadius:18,backgroundColor:"#EDF1F5",margin:3},pillActive:{backgroundColor:"#101D35"},pillText:{fontSize:11,color:"#42516A",fontWeight:"700"},pillTextActive:{color:"#FFFFFF"},content:{padding:16,paddingBottom:40},eyebrow:{fontSize:10,fontWeight:"800",letterSpacing:1.5,color:"#A47B32"},heading:{fontSize:25,fontWeight:"900",color:"#14233C",marginTop:5},intro:{fontSize:13,lineHeight:19,color:"#647188",marginTop:6,marginBottom:14},notice:{backgroundColor:"#FFF4D9",color:"#6E5521",padding:10,borderRadius:8,fontSize:11,marginBottom:12},metrics:{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between"},metric:{width:"48%",backgroundColor:"#FFFFFF",borderRadius:12,padding:14,marginBottom:10,borderWidth:1,borderColor:"#E6EAF0"},metricValue:{fontSize:27,fontWeight:"900",color:"#15243D"},metricLabel:{fontSize:11,color:"#68758A",marginTop:2},metricLine:{height:3,borderRadius:3,marginTop:12,width:"45%"},sectionTitle:{fontSize:15,fontWeight:"900",color:"#182943",marginTop:17,marginBottom:9},categoryWrap:{flexDirection:"row",flexWrap:"wrap",marginBottom:8},category:{backgroundColor:"#E8EDF4",borderRadius:7,paddingHorizontal:10,paddingVertical:8,marginRight:6,marginBottom:6},categoryText:{fontSize:11,fontWeight:"700",color:"#3B4A61"},panel:{backgroundColor:"#FFFFFF",borderRadius:12,padding:14,marginBottom:10,borderWidth:1,borderColor:"#E6EAF0"},cardTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap"},cardTitle:{fontSize:14,fontWeight:"800",color:"#192A44",flex:1,marginRight:8},status:{paddingHorizontal:8,paddingVertical:5,borderRadius:12,marginBottom:5},statusText:{fontSize:9,fontWeight:"800",color:"#39475A"},muted:{fontSize:11,color:"#748197",marginTop:5,lineHeight:16},body:{fontSize:12,color:"#526078",lineHeight:18,marginTop:8},field:{marginTop:10},fieldLabel:{fontSize:11,fontWeight:"800",color:"#43516A",marginBottom:5},input:{backgroundColor:"#F7F9FB",borderWidth:1,borderColor:"#DCE3EB",borderRadius:8,paddingHorizontal:11,paddingVertical:10,fontSize:12,color:"#1C2B43"},textArea:{minHeight:88},primaryButton:{backgroundColor:"#15243D",padding:13,borderRadius:8,alignItems:"center",marginTop:14},primaryText:{color:"#FFFFFF",fontSize:12,fontWeight:"800"},secondaryButton:{alignSelf:"flex-start",paddingHorizontal:12,paddingVertical:8,borderRadius:7,backgroundColor:"#E8EDF4",marginTop:-3,marginBottom:12},secondaryText:{fontSize:10,fontWeight:"800",color:"#263852"},small:{fontSize:10,color:"#7B8798",lineHeight:15,marginTop:7},progressTrack:{height:8,backgroundColor:"#E7ECF2",borderRadius:8,overflow:"hidden",marginTop:13},progressFill:{height:8,backgroundColor:"#C69A45",borderRadius:8},progressText:{fontSize:10,fontWeight:"800",color:"#536178",marginTop:6},footer:{borderTopWidth:1,borderTopColor:"#DDE3EA",marginTop:18,paddingTop:15},footerTitle:{fontSize:12,fontWeight:"800",color:"#1B2B45"}
});
