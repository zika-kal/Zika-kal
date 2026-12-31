"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, Award, BarChart3, Bell, BookOpen,
  BookOpenCheck, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, ClipboardCheck, Clock3, Download, FileCheck2,
  FileText, GraduationCap, LayoutDashboard, Library, LockKeyhole, Menu,
  MessageSquare, Play, Plus, Search, Settings, ShieldCheck, Sparkles, Star,
  Target, Upload, Users, Wallet, X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import s from "./zika-education-workspace.module.css";

type Locale = "am" | "en";
type Role = "student" | "instructor" | "admin";
type Item = { id: string; label: string; icon: LucideIcon; group?: string };
type Course = { title: string; category: string; level: string; duration: string; lessons: number; progress: number; image: string; instructor: string; price: string };

const studentNav: Item[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "discover", label: "Discover courses", icon: Search },
  { id: "my-courses", label: "My courses", icon: BookOpen },
  { id: "learning", label: "Course learning", icon: Play },
  { id: "progress", label: "Learning progress", icon: Activity },
  { id: "assignments", label: "Assignments", icon: ClipboardCheck },
  { id: "quizzes", label: "Quizzes & exams", icon: FileCheck2 },
  { id: "exam-center", label: "Examination center", icon: Target },
  { id: "instructions", label: "Exam instructions", icon: FileText },
  { id: "attempt", label: "Exam attempt", icon: Clock3 },
  { id: "results", label: "Results & review", icon: BarChart3 },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "support", label: "Support", icon: CircleHelp },
  { id: "profile", label: "Profile & settings", icon: Settings },
];
const instructorNav: Item[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "application", label: "Application & status", icon: FileCheck2 },
  { id: "profile", label: "Instructor profile", icon: Users },
  { id: "courses", label: "My courses", icon: BookOpen },
  { id: "builder", label: "Course builder", icon: Plus },
  { id: "lessons", label: "Sections & lessons", icon: Library },
  { id: "resources", label: "Learning resources", icon: FileText },
  { id: "question-bank", label: "Assessments & question bank", icon: ClipboardCheck },
  { id: "course-exams", label: "Course exams", icon: GraduationCap },
  { id: "independent-exams", label: "Independent exams", icon: ShieldCheck },
  { id: "learners", label: "Learners & enrollments", icon: Users },
  { id: "grading", label: "Progress & grading", icon: CheckCircle2 },
  { id: "completion", label: "Certificates & completion", icon: Award },
  { id: "reviews", label: "Reviews & feedback", icon: Star },
  { id: "earnings", label: "Earnings & reports", icon: Wallet },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "support", label: "Support", icon: CircleHelp },
  { id: "settings", label: "Settings & security", icon: Settings },
];
const adminNav: Item[] = [
  { id: "overview", label: "Education overview", icon: LayoutDashboard },
  { id: "applications", label: "Instructor applications", icon: FileCheck2 },
  { id: "learners", label: "Learner directory", icon: Users },
  { id: "enrollments", label: "Enrollments & access", icon: BookOpen },
  { id: "catalogue", label: "Course governance", icon: Library },
  { id: "exams", label: "Exams & result governance", icon: ShieldCheck },
  { id: "certificates", label: "Certificates & complaints", icon: Award },
  { id: "analytics", label: "Education analytics", icon: BarChart3 },
];
const courses: Course[] = [
  { title: "Brand Strategy Essentials", category: "Business", level: "Beginner", duration: "4h 20m", lessons: 18, progress: 72, image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=85", instructor: "Mekdes Tadesse", price: "SAMPLE · Free preview" },
  { title: "Design Systems in Practice", category: "Design", level: "Intermediate", duration: "6h 10m", lessons: 24, progress: 38, image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=900&q=85", instructor: "Daniel Kebede", price: "SAMPLE · Demo access" },
  { title: "Build Your Digital Business", category: "Technology", level: "Beginner", duration: "3h 45m", lessons: 16, progress: 0, image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=85", instructor: "Hana Mulu", price: "SAMPLE · Free preview" },
  { title: "Modern Product Photography", category: "Creative", level: "Intermediate", duration: "5h 05m", lessons: 20, progress: 0, image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=900&q=85", instructor: "Samuel A.", price: "SAMPLE · Demo access" },
];
const copy = {
  en: {
    brand: "ZIKA Education", tagline: "LEARN · BUILD · GROW", preview: "INTERACTIVE WORKSPACE PREVIEW", sample: "SAMPLE DATA · NO LIVE ENROLLMENTS OR PAYMENTS",
    student: "Student", instructor: "Instructor", admin: "Education Admin", public: "Course catalogue", search: "Search courses, subjects and instructors…",
    hello: "Good morning", welcome: "Your learning journey, clearly organised.", continue: "Continue learning", resume: "Resume course", viewAll: "View all",
    enrolled: "Enrolled courses", completed: "Completed", hours: "Learning hours", certificates: "Certificates", weekly: "Weekly activity",
    inProgress: "In progress", recommended: "Recommended for you", nextLesson: "Next lesson", due: "Due soon", upcoming: "Upcoming assessments",
    course: "Course", courses: "Courses", results: "Results", earnings: "Earnings", instructorLabel: "Instructor", progress: "Progress", status: "Status", open: "Open", start: "Start learning", details: "Course details",
    all: "All courses", business: "Business", design: "Design", technology: "Technology", creative: "Creative", beginner: "Beginner", intermediate: "Intermediate",
    courseOverview: "Course overview", curriculum: "Curriculum", outcomes: "What you will learn", lessons: "Lessons", resources: "Resources", markComplete: "Mark lesson complete",
    assignmentTitle: "Submit your assignment", upload: "Choose sample file", submit: "Submit for review", submitted: "Sample submission saved in this preview.",
    examTitle: "Assessment centre", examText: "Review eligibility and instructions before starting an assessment.", practice: "Practice test", mock: "Mock examination", professional: "Professional assessment",
    begin: "Review instructions", time: "Time limit", questions: "Questions", attempts: "Attempts", result: "Result", passed: "Passed", pending: "Pending review",
    instructorTitle: "Teach what you know. Help others grow.", instructorText: "Create structured courses, guide learners and track progress from one workspace.",
    apply: "Submit instructor application", pendingApproval: "Instructor approval required before publishing courses or independent exams.",
    draft: "Create course draft", newCourse: "New course", courseTitle: "Course title", description: "Short course description", saveDraft: "Save sample draft",
    builder: "Course builder", section: "Section", lesson: "Lesson", addSection: "Add section", addLesson: "Add lesson", publish: "Request publication review",
    draftSaved: "Sample draft saved locally for this preview.", reviewGate: "Publishing is locked until an authorised approval state is present.",
    learners: "Learners", enrolments: "Enrollments", completionRate: "Completion rate", feedback: "Learner feedback", pendingWork: "Submissions awaiting review",
    adminTitle: "Education governance", adminText: "Review instructor access, course quality, learner access and examination integrity.",
    applications: "Applications awaiting review", activeCourses: "Published courses", activeLearners: "Active learners", examIntegrity: "Exam integrity",
    approveDemo: "Preview status only", noBackend: "Backend is not connected. All records and actions are illustrative.", empty: "Nothing to show yet",
    profile: "Profile", settings: "Settings", notifications: "Notifications", support: "Support", language: "Language", security: "Security",
    menu: "Workspace navigation", notice: "This is a UI prototype. Your action has not been sent to a server.", category: "Category", filter: "Filter",
  },
  am: {
    brand: "ZIKA ትምህርት", tagline: "ተማር · ገንባ · አድግ", preview: "የሚሰራ የWORKSPACE ናሙና", sample: "የናሙና መረጃ · ቀጥታ ምዝገባ ወይም ክፍያ የለም",
    student: "ተማሪ", instructor: "አስተማሪ", admin: "የትምህርት አስተዳዳሪ", public: "የትምህርት ካታሎግ", search: "ትምህርቶችን፣ ዘርፎችን እና አስተማሪዎችን ይፈልጉ…",
    hello: "እንኳን ደህና መጡ", welcome: "የትምህርት ጉዞዎ በተደራጀ መንገድ።", continue: "ትምህርትዎን ይቀጥሉ", resume: "ትምህርቱን ቀጥል", viewAll: "ሁሉንም ይመልከቱ",
    enrolled: "የተመዘገቡ ትምህርቶች", completed: "የተጠናቀቁ", hours: "የትምህርት ሰዓታት", certificates: "ሰርተፊኬቶች", weekly: "የሳምንቱ እንቅስቃሴ",
    inProgress: "በሂደት ላይ", recommended: "ለእርስዎ የተመረጡ", nextLesson: "ቀጣይ ትምህርት", due: "በቅርቡ የሚደርስ", upcoming: "ቀጣይ ፈተናዎች",
    course: "ትምህርት", courses: "ትምህርቶች", results: "ውጤቶች", earnings: "ገቢ", instructorLabel: "አስተማሪ", progress: "እድገት", status: "ሁኔታ", open: "ክፈት", start: "መማር ጀምር", details: "የትምህርት ዝርዝር",
    all: "ሁሉም", business: "ንግድ", design: "ዲዛይን", technology: "ቴክኖሎጂ", creative: "ፈጠራ", beginner: "ጀማሪ", intermediate: "መካከለኛ",
    courseOverview: "የትምህርቱ አጠቃላይ እይታ", curriculum: "የትምህርት ይዘት", outcomes: "የሚያገኙት እውቀት", lessons: "ትምህርቶች", resources: "የትምህርት ሀብቶች", markComplete: "ትምህርቱን እንደተጠናቀቀ ምልክት አድርግ",
    assignmentTitle: "የቤት ሥራዎን ያስረክቡ", upload: "የናሙና ፋይል ይምረጡ", submit: "ለግምገማ አስረክብ", submitted: "የናሙና ማስረከቢያ በዚህ preview ውስጥ ተቀምጧል።",
    examTitle: "የፈተና ማዕከል", examText: "ፈተና ከመጀመርዎ በፊት ብቁነትን እና መመሪያዎችን ይመልከቱ።", practice: "የልምምድ ፈተና", mock: "የሙከራ ፈተና", professional: "የሙያ ፈተና",
    begin: "መመሪያዎችን ይመልከቱ", time: "የጊዜ ገደብ", questions: "ጥያቄዎች", attempts: "ሙከራዎች", result: "ውጤት", passed: "አልፏል", pending: "ግምገማ በመጠባበቅ ላይ",
    instructorTitle: "የሚያውቁትን ያስተምሩ፤ ሌሎችን ያሳድጉ።", instructorText: "ትምህርቶችን ይገንቡ፣ ተማሪዎችን ይምሩ እና እድገታቸውን ይከታተሉ።",
    apply: "የአስተማሪነት ማመልከቻ አስገባ", pendingApproval: "ትምህርት ወይም ገለልተኛ ፈተና ከማተም በፊት የአስተዳዳሪ ፈቃድ ያስፈልጋል።",
    draft: "የትምህርት ረቂቅ ፍጠር", newCourse: "አዲስ ትምህርት", courseTitle: "የትምህርት ርዕስ", description: "አጭር መግለጫ", saveDraft: "የናሙና ረቂቅ አስቀምጥ",
    builder: "የትምህርት መገንቢያ", section: "ክፍል", lesson: "ትምህርት", addSection: "ክፍል ጨምር", addLesson: "ትምህርት ጨምር", publish: "ለህትመት ግምገማ ላክ",
    draftSaved: "የናሙና ረቂቅ በዚህ preview ውስጥ ተቀምጧል።", reviewGate: "የተፈቀደ የማተሚያ ሁኔታ እስኪኖር ድረስ ማተም ተቆልፏል።",
    learners: "ተማሪዎች", enrolments: "ምዝገባዎች", completionRate: "የማጠናቀቂያ መጠን", feedback: "የተማሪ አስተያየት", pendingWork: "ግምገማ የሚጠብቁ ማስረከቢያዎች",
    adminTitle: "የትምህርት አስተዳደር", adminText: "የአስተማሪ ፈቃድ፣ የትምህርት ጥራት፣ የተማሪ መዳረሻ እና የፈተና ደህንነትን ይቆጣጠሩ።",
    applications: "ግምገማ የሚጠብቁ ማመልከቻዎች", activeCourses: "የታተሙ ትምህርቶች", activeLearners: "ንቁ ተማሪዎች", examIntegrity: "የፈተና ደህንነት",
    approveDemo: "የpreview ሁኔታ ብቻ", noBackend: "Backend አልተገናኘም። ሁሉም መረጃዎች ለማሳያ ብቻ ናቸው።", empty: "እስካሁን የሚታይ ነገር የለም",
    profile: "መገለጫ", settings: "ቅንብሮች", notifications: "ማሳወቂያዎች", support: "ድጋፍ", language: "ቋንቋ", security: "ደህንነት",
    menu: "የWORKSPACE ምናሌ", notice: "ይህ UI prototype ነው። እርምጃዎ ወደ server አልተላከም።", category: "ዘርፍ", filter: "ማጣሪያ",
  }
};
const translate = (role: Role, id: string, lang: Locale) => {
  const names = lang === "am" ? {
    overview: "አጠቃላይ እይታ", discover: "ትምህርት ያግኙ", "my-courses": "የእኔ ትምህርቶች", learning: "መማር", progress: "የትምህርት እድገት", assignments: "የቤት ሥራዎች", quizzes: "ጥያቄዎች እና ፈተናዎች", "exam-center": "የፈተና ማዕከል", instructions: "የፈተና መመሪያ", attempt: "የፈተና ሙከራ", results: "ውጤቶች", certificates: "ሰርተፊኬቶች", notifications: "ማሳወቂያዎች", support: "ድጋፍ", profile: "መገለጫ እና ቅንብሮች",
    application: "ማመልከቻ እና ሁኔታ", courses: "የእኔ ትምህርቶች", builder: "የትምህርት መገንቢያ", lessons: "ክፍሎች እና ትምህርቶች", resources: "የትምህርት ሀብቶች", "question-bank": "የጥያቄ ባንክ", "course-exams": "የትምህርት ፈተናዎች", "independent-exams": "ገለልተኛ ፈተናዎች", learners: "ተማሪዎች እና ምዝገባዎች", grading: "እድገት እና ውጤት መስጠት", completion: "ሰርተፊኬት እና ማጠናቀቂያ", reviews: "ግምገማዎች", earnings: "ገቢ እና ሪፖርቶች", settings: "ቅንብሮች እና ደህንነት",
    applications: "የአስተማሪ ማመልከቻዎች", enrollments: "ምዝገባዎች እና መዳረሻ", catalogue: "የትምህርት ቁጥጥር", exams: "ፈተናዎች እና ውጤቶች", analytics: "የትምህርት ትንታኔ"
  } : {};
  const item = [...studentNav, ...instructorNav, ...adminNav].find(x => x.id === id);
  return names[id as keyof typeof names] || item?.label || id.replaceAll("-", " ");
};

export function ZikaEducationWorkspace({ lang }: { lang: Locale }) {
  const t = copy[lang];
  const [role, setRole] = useState<Role>("student");
  const [page, setPage] = useState("overview");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [notice, setNotice] = useState("");
  const [lessonDone, setLessonDone] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftDescription, setDraftDescription] = useState("");
  const [sections, setSections] = useState(["Getting started", "Core concepts"]);
  const [quizChoice, setQuizChoice] = useState("b");
  const [examStarted, setExamStarted] = useState(false);
  const nav = role === "student" ? studentNav : role === "instructor" ? instructorNav : adminNav;
  const filtered = useMemo(() => courses.filter(c => (category === "All" || c.category === category) && (c.title + c.category + c.instructor).toLowerCase().includes(query.toLowerCase())), [category, query]);
  const go = (id: string) => { setPage(id); setNotice(""); };
  const notify = () => setNotice(t.notice);
  const title = translate(role, page, lang);
  const Card = ({ course, action }: { course: Course; action: string }) => (
    <article className={s.courseCard}>
      <div className={s.courseImage} style={{ backgroundImage: "url(" + course.image + ")" }}><span>DEMO COURSE</span></div>
      <div className={s.courseBody}>
        <div className={s.courseMeta}><span>{course.category}</span><span>{course.level}</span></div>
        <h3>{course.title}</h3><p>{course.instructor}</p>
        {role === "student" && course.progress > 0 && <div className={s.progressLine}><i style={{ width: course.progress + "%" }} /></div>}
        <div className={s.courseFoot}><small>{course.lessons} lessons · {course.duration}</small><button onClick={() => { go(role === "student" ? "learning" : "builder"); }}>{action}<ArrowRight size={14} /></button></div>
      </div>
    </article>
  );
  const Metric = ({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) => <article className={s.metric}><span><Icon size={17} /></span><b>{value}</b><small>{label}</small></article>;
  const Header = ({ eyebrow, heading, text }: { eyebrow: string; heading: string; text: string }) => <header className={s.pageHeader}><span>{eyebrow}</span><h1>{heading}</h1><p>{text}</p></header>;
  const Empty = ({ label }: { label: string }) => <div className={s.empty}><BookOpen size={25} /><b>{label}</b><p>{t.noBackend}</p></div>;

  const studentContent = () => {
    if (page === "overview") return <>
      <Header eyebrow="STUDENT / OVERVIEW" heading={t.hello + ", Dawit."} text={t.welcome} />
      <div className={s.metrics}><Metric icon={BookOpen} value="04" label={t.enrolled} /><Metric icon={CheckCircle2} value="02" label={t.completed} /><Metric icon={Clock3} value="18.5h" label={t.hours} /><Metric icon={Award} value="01" label={t.certificates} /></div>
      <div className={s.sectionHeading}><div><span>YOUR LEARNING</span><h2>{t.continue}</h2></div><button onClick={() => go("my-courses")}>{t.viewAll}<ArrowRight size={14}/></button></div>
      <div className={s.courseGrid}>{courses.filter(c => c.progress > 0).map(c => <Card key={c.title} course={c} action={t.resume}/>)}</div>
      <div className={s.dashboardGrid}><section className={s.panel}><div className={s.sectionHeading}><div><span>THIS WEEK</span><h2>{t.weekly}</h2></div><Activity size={18}/></div><div className={s.chart}>{[38,64,47,82,58,92,40].map((v,i)=><div key={i}><i style={{height:v+"%"}}/><small>{["M","T","W","T","F","S","S"][i]}</small></div>)}</div></section><section className={s.panel}><div className={s.sectionHeading}><div><span>UP NEXT</span><h2>{t.upcoming}</h2></div><CalendarDays size={18}/></div><div className={s.noticeRow}><span className={s.noticeIcon}><ClipboardCheck size={17}/></span><div><b>Brand strategy · Unit quiz</b><small>Tomorrow · 20 minutes</small></div><ChevronRight size={16}/></div><div className={s.noticeRow}><span className={s.noticeIcon}><FileText size={17}/></span><div><b>Design systems · Assignment</b><small>Due in 3 days</small></div><ChevronRight size={16}/></div></section></div>
      <div className={s.sectionHeading}><div><span>CURATED FOR YOU</span><h2>{t.recommended}</h2></div><button onClick={() => go("discover")}>{t.viewAll}<ArrowRight size={14}/></button></div><div className={s.courseGrid}>{courses.slice(2).map(c => <Card key={c.title} course={c} action={t.details}/>)}</div>
    </>;
    if (page === "discover" || page === "my-courses") return <>
      <Header eyebrow={"STUDENT / " + (page === "discover" ? "DISCOVER" : "ENROLLMENTS")} heading={page === "discover" ? t.public : t.enrolled} text={page === "discover" ? "Explore structured learning paths from approved instructors." : "Your enrolled learning paths and course access."} />
      <div className={s.filters}><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Business</option><option>Design</option><option>Technology</option><option>Creative</option></select></div>
      <div className={s.courseGrid}>{(page === "my-courses" ? filtered.filter(c=>c.progress>0) : filtered).map(c=><Card key={c.title} course={c} action={page==="discover"?t.details:t.resume}/>)}</div>
      {filtered.length===0&&<Empty label={t.empty}/>}
    </>;
    if (page === "learning") return <>
      <Header eyebrow="STUDENT / LEARNING PLAYER" heading="Brand Strategy Essentials" text="Module 03 · Positioning and audience insight" />
      <div className={s.playerLayout}><section className={s.player}><div className={s.video}><button onClick={notify}><Play size={28} fill="currentColor"/></button><span>LESSON PREVIEW · 08:42</span></div><h2>Build a clear brand position</h2><p>Learn how to define your audience, identify meaningful differences and turn research into a practical positioning statement.</p><div className={s.lessonActions}><button className={s.primaryButton} onClick={()=>{setLessonDone(!lessonDone);setNotice(lessonDone?"Lesson marked incomplete.":"Lesson completion updated in this preview.");}}>{lessonDone?<CheckCircle2 size={15}/>:<Check size={15}/>} {lessonDone?"Completed":t.markComplete}</button><button onClick={notify}><Download size={15}/> {t.resources}</button></div></section><aside className={s.panel}><h3>{t.curriculum}</h3>{["Introduction to brand strategy","Audience and research","Positioning and differentiation","Brand voice and identity","Final knowledge check"].map((v,i)=><button key={v} className={i===2?s.lessonActive:s.lessonItem} onClick={()=>setNotice("Lesson selection is a preview interaction.")}><span>{i<2?<CheckCircle2 size={15}/>:<Play size={14}/>}</span><div><b>{v}</b><small>{i===2?"Current lesson":"Lesson "+(i+1)}</small></div></button>)}</aside></div>
    </>;
    if (page === "progress") return <><Header eyebrow="STUDENT / ANALYTICS" heading={t.progress} text="Track your course activity and learning milestones."/><div className={s.metrics}><Metric icon={Target} value="72%" label={t.completionRate}/><Metric icon={Clock3} value="18.5h" label={t.hours}/><Metric icon={CheckCircle2} value="42" label={t.completed}/><Metric icon={Award} value="01" label={t.certificates}/></div><section className={s.panel}><h2>Course completion</h2>{courses.map(c=><div className={s.progressRow} key={c.title}><div><b>{c.title}</b><small>{c.progress}% complete</small></div><div className={s.progressLine}><i style={{width:c.progress+"%"}}/></div></div>)}</section></>;
    if (page === "assignments") return <><Header eyebrow="STUDENT / SUBMISSIONS" heading="Assignments" text="Review your tasks and submit work for instructor feedback."/><div className={s.panel}><div className={s.noticeRow}><ClipboardCheck size={18}/><div><b>Brand positioning worksheet</b><small>Due Jan 08 · Not submitted</small></div><span className={s.status}>Open</span></div><h3>{t.assignmentTitle}</h3><p>Upload a sample file to preview the submission interaction. No file is sent to a server.</p><label className={s.upload}><Upload size={18}/>{t.upload}<input type="file" onChange={()=>setSubmitted(false)}/></label><button className={s.primaryButton} onClick={()=>{setSubmitted(true);setNotice(t.submitted);}}>{t.submit}</button>{submitted&&<p className={s.success}><CheckCircle2 size={15}/>{t.submitted}</p>}</div></>;
    if (page === "quizzes" || page === "exam-center" || page === "instructions" || page === "attempt" || page === "results") return <><Header eyebrow="STUDENT / ASSESSMENTS" heading={page==="results"?t.results:page==="exam-center"?t.examTitle:page==="attempt"?"Practice assessment":page==="instructions"?t.begin:t.upcoming} text={t.examText}/>{page==="exam-center"?<div className={s.examGrid}>{[[t.practice,"Practice · 10 questions","15 min"],[t.mock,"Mock · 30 questions","45 min"],[t.professional,"Professional · Eligibility required","60 min"]].map(x=><article className={s.panel} key={x[0]}><span className={s.eyebrow}>ASSESSMENT</span><h3>{x[0]}</h3><p>{x[1]}</p><small>{x[2]}</small><button className={s.primaryButton} onClick={()=>go("instructions")}>{t.begin}<ArrowRight size={14}/></button></article>)}</div>:page==="instructions"?<section className={s.panel}><h2>Before you begin</h2><ul className={s.rules}><li>Check your eligibility and available attempts.</li><li>Keep a stable connection during the attempt.</li><li>The timer continues once a real exam begins.</li><li>Results are private and released according to grading rules.</li></ul><div className={s.examMeta}><span>{t.time}: 15 min</span><span>{t.questions}: 10</span><span>{t.attempts}: 2</span></div><button className={s.primaryButton} onClick={()=>go("attempt")}>{t.begin}<ArrowRight size={14}/></button></section>:page==="attempt"?<section className={s.panel}><div className={s.examMeta}><span>QUESTION 01 / 10</span><span>14:32 remaining · SAMPLE TIMER</span></div><h2>Which statement best describes a brand position?</h2>{["A company’s list of products","A clear place a brand aims to own in its audience’s mind","A social media posting schedule","A logo colour palette"].map((v,i)=><label className={s.answer} key={v}><input type="radio" name="answer" checked={quizChoice===String(i)} onChange={()=>setQuizChoice(String(i))}/>{v}</label>)}<button className={s.primaryButton} onClick={()=>{setExamStarted(true);go("results");}}>{examStarted?"Submitted": "Submit sample answer"}</button></section>:<section className={s.panel}><h2>{page==="results"?"Practice assessment · Sample result":"Course assessments"}</h2><div className={s.noticeRow}><Award size={20}/><div><b>{page==="results"?"8 / 10 · 80%":"Brand strategy · Unit quiz"}</b><small>{page==="results"?"Auto-graded sample result · Passed":"Due tomorrow · 20 minutes"}</small></div><span className={s.status}>{page==="results"?t.passed:t.pending}</span></div><p>Manual grading items remain pending until an authorised instructor releases results.</p></section>}</>;
    if (page === "certificates") return <><Header eyebrow="STUDENT / ACHIEVEMENTS" heading={t.certificates} text="Certificates are issued only after configured completion and assessment rules are satisfied."/><section className={s.certificate}><Award size={40}/><div><span>ZIKA LEARNING ACHIEVEMENT</span><h2>Brand Strategy Essentials</h2><p>Sample certificate preview · Completion status illustrative</p></div><button onClick={notify}><Download size={15}/> Preview download</button></section></>;
    if (page === "notifications") return <><Header eyebrow="STUDENT / UPDATES" heading={t.notifications} text="Course, assignment and assessment updates."/><section className={s.panel}><div className={s.noticeRow}><Bell size={18}/><div><b>New lesson available</b><small>Design Systems · 2 hours ago</small></div></div><div className={s.noticeRow}><ClipboardCheck size={18}/><div><b>Assignment due soon</b><small>Brand Strategy · Yesterday</small></div></div></section></>;
    return <><Header eyebrow="STUDENT / ACCOUNT" heading={title} text="Your learning account uses your canonical ZIKA identity."/><section className={s.panel}><div className={s.profileBlock}><span>DA</span><div><h2>Dawit Alemu</h2><p>Student workspace · Sample profile</p></div></div><div className={s.settingGrid}>{["Profile details","Language preference","Notification preferences","Account security","Help and support"].map(x=><button key={x} onClick={notify}>{x}<ChevronRight size={16}/></button>)}</div></section></>;
  };

  const instructorContent = () => {
    if (page === "overview") return <><Header eyebrow="INSTRUCTOR / OVERVIEW" heading={t.instructorTitle} text={t.instructorText}/><div className={s.metrics}><Metric icon={BookOpen} value="04" label={t.activeCourses}/><Metric icon={Users} value="128" label={t.learners}/><Metric icon={Activity} value="76%" label={t.completionRate}/><Metric icon={Wallet} value="$0.00" label="DEMO earnings"/></div><div className={s.dashboardGrid}><section className={s.panel}><div className={s.sectionHeading}><div><span>COURSE PERFORMANCE</span><h2>{t.courses}</h2></div><button onClick={()=>go("courses")}>{t.viewAll}</button></div>{courses.slice(0,3).map(c=><div className={s.progressRow} key={c.title}><div><b>{c.title}</b><small>32 learners · Sample data</small></div><span>{c.progress||"Draft"}%</span></div>)}</section><section className={s.panel}><h2>{t.pendingWork}</h2><div className={s.noticeRow}><ClipboardCheck size={18}/><div><b>Brand positioning worksheet</b><small>8 submissions · Awaiting review</small></div><button onClick={()=>go("grading")}>Review</button></div><div className={s.noticeRow}><MessageSquare size={18}/><div><b>New learner feedback</b><small>2 new comments</small></div></div></section></div><div className={s.gate}><LockKeyhole size={18}/><div><b>{t.pendingApproval}</b><small>Instructor status: Sample · Not verified</small></div></div></>;
    if (page === "application") return <><Header eyebrow="INSTRUCTOR / ACCESS" heading={t.apply} text="Instructor capabilities are enabled only after the required review and approval."/><section className={s.panel}><div className={s.statusLarge}><Clock3 size={24}/><div><b>Application not submitted</b><small>Sample state · No application was sent</small></div></div><label className={s.field}>Teaching experience<input placeholder="Describe your experience"/></label><label className={s.field}>Areas of expertise<input placeholder="e.g. Design, business, technology"/></label><button className={s.primaryButton} onClick={notify}>{t.apply}</button><p className={s.muted}>{t.pendingApproval}</p></section></>;
    if (page === "courses" || page === "builder" || page === "lessons" || page === "resources") return <><Header eyebrow={"INSTRUCTOR / " + page.toUpperCase()} heading={page==="builder"?t.builder:page==="lessons"?t.lessons:page==="resources"?t.resources:t.courses} text="Create and organise structured learning content. Changes remain in this local UI preview."/><div className={s.sectionHeading}><div><span>COURSE MANAGEMENT</span><h2>{t.newCourse}</h2></div><button className={s.primaryButton} onClick={()=>go("builder")}><Plus size={14}/>{t.draft}</button></div><section className={s.panel}><label className={s.field}>{t.courseTitle}<input value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} placeholder="e.g. Introduction to product design"/></label><label className={s.field}>{t.description}<textarea value={draftDescription} onChange={e=>setDraftDescription(e.target.value)} placeholder="What will learners achieve?"/></label><div className={s.builderSections}><div className={s.sectionHeading}><h3>{t.curriculum}</h3><button onClick={()=>setSections(v=>[...v,"New section "+(v.length+1)])}><Plus size={14}/>{t.addSection}</button></div>{sections.map((v,i)=><div className={s.builderRow} key={v}><span>{String(i+1).padStart(2,"0")}</span><b>{v}</b><button onClick={()=>setNotice(t.notice)}><Plus size={14}/>{t.addLesson}</button></div>)}</div><button className={s.primaryButton} onClick={()=>{setNotice(t.draftSaved);}}>{t.saveDraft}</button><button className={s.secondaryButton} onClick={()=>setNotice(t.reviewGate)}>{t.publish}<LockKeyhole size={14}/></button></section><div className={s.courseGrid}>{courses.slice(0,2).map(c=><Card key={c.title} course={c} action={t.details}/>)}</div></>;
    if (page === "question-bank" || page === "course-exams" || page === "independent-exams") return <><Header eyebrow="INSTRUCTOR / ASSESSMENTS" heading={title} text="Create questions and course assessments using the shared examination experience."/><div className={s.metrics}><Metric icon={ClipboardCheck} value="36" label="Sample questions"/><Metric icon={FileCheck2} value="04" label="Draft assessments"/><Metric icon={ShieldCheck} value="Approval" label="Independent exams"/></div><section className={s.panel}><h2>Question bank</h2><div className={s.noticeRow}><FileText size={18}/><div><b>Multiple choice · Brand strategy</b><small>Sample question · Auto-graded</small></div><button onClick={notify}>Edit</button></div><div className={s.noticeRow}><FileText size={18}/><div><b>Short answer · Design principles</b><small>Sample question · Manual review</small></div><button onClick={notify}>Edit</button></div><button className={s.primaryButton} onClick={notify}><Plus size={14}/> Add sample question</button><div className={s.gate}><LockKeyhole size={17}/>{t.reviewGate}</div></section></>;
    if (page === "learners" || page === "grading") return <><Header eyebrow="INSTRUCTOR / LEARNER MANAGEMENT" heading={page==="grading"?t.pendingWork:t.learners} text="View only learners and submissions assigned to your authorised courses."/><section className={s.panel}><div className={s.noticeRow}><span className={s.avatar}>MA</span><div><b>Meron A. · Brand Strategy</b><small>Assignment submitted · Needs grading</small></div><button onClick={notify}>Review</button></div><div className={s.noticeRow}><span className={s.avatar}>BK</span><div><b>Bereket K. · Design Systems</b><small>Quiz auto-graded · 86%</small></div><span className={s.status}>Complete</span></div><div className={s.noticeRow}><span className={s.avatar}>HT</span><div><b>Hana T. · Brand Strategy</b><small>Course progress · 54%</small></div><span className={s.status}>Active</span></div></section></>;
    if (page === "completion") return <><Header eyebrow="INSTRUCTOR / COMPLETION" heading={t.certificates} text="Configure completion criteria and review eligible certificate records."/><section className={s.panel}><h2>Brand Strategy Essentials</h2><div className={s.settingGrid}>{["Complete all required lessons","Pass the final assessment (70%)","Review manual grading before release"].map(x=><label key={x} className={s.checkRow}><input type="checkbox" defaultChecked/>{x}</label>)}</div><div className={s.gate}><LockKeyhole size={17}/> Certificate issuance requires verified completion rules and authorised backend action.</div></section></>;
    if (page === "reviews") return <><Header eyebrow="INSTRUCTOR / FEEDBACK" heading={t.feedback} text="Authentic learner feedback will appear here when available."/><section className={s.panel}><div className={s.review}><b>“Clear and practical lessons.”</b><small>Sample review · Brand Strategy · ★★★★★</small></div><div className={s.review}><b>“Helpful examples and structured modules.”</b><small>Sample review · Design Systems · ★★★★☆</small></div></section></>;
    if (page === "earnings") return <><Header eyebrow="INSTRUCTOR / REPORTS" heading={t.earnings} text="Financial figures must come from verified ledger records. Values below are placeholders."/><div className={s.metrics}><Metric icon={Wallet} value="$0.00" label="DEMO gross revenue"/><Metric icon={ArrowDownRight} value="$0.00" label="DEMO platform fees"/><Metric icon={Wallet} value="$0.00" label="DEMO payable balance"/></div><Empty label={t.empty}/></>;
    return <><Header eyebrow="INSTRUCTOR / ACCOUNT" heading={title} text="Manage your instructor profile and workspace preferences."/><section className={s.panel}><div className={s.settingGrid}>{["Instructor profile","Notifications","Language","Security","Support"].map(x=><button key={x} onClick={notify}>{x}<ChevronRight size={16}/></button>)}</div></section></>;
  };

  const adminContent = () => {
    if (page === "overview") return <><Header eyebrow="EDUCATION / ADMINISTRATION" heading={t.adminTitle} text={t.adminText}/><div className={s.metrics}><Metric icon={Users} value="12" label={t.applications}/><Metric icon={BookOpen} value="48" label={t.activeCourses}/><Metric icon={GraduationCap} value="1,240" label={t.activeLearners}/><Metric icon={ShieldCheck} value="Protected" label={t.examIntegrity}/></div><div className={s.dashboardGrid}><section className={s.panel}><h2>Pending reviews</h2>{["Instructor applications","Course publication requests","Independent exam requests"].map(x=><div className={s.noticeRow} key={x}><FileCheck2 size={18}/><div><b>{x}</b><small>Sample queue · Review required</small></div><button onClick={()=>go("applications")}>Open</button></div>)}</section><section className={s.panel}><h2>Governance checks</h2>{["Instructor approval gates","Course content moderation","Exam attempt integrity","Result release controls"].map(x=><div className={s.noticeRow} key={x}><ShieldCheck size={17}/><div><b>{x}</b><small>Policy control · Sample state</small></div></div>)}</section></div></>;
    if (page === "applications") return <><Header eyebrow="ADMIN / INSTRUCTOR ACCESS" heading={t.applications} text="Review instructor applications and assign only scoped, approved capabilities."/><section className={s.panel}>{["Mekdes Tadesse · Brand design","Daniel Kebede · Software engineering","Hana Mulu · Business education"].map(x=><div className={s.noticeRow} key={x}><span className={s.avatar}>IN</span><div><b>{x}</b><small>Application received · Sample record</small></div><button onClick={notify}>{t.approveDemo}</button></div>)}</section></>;
    if (page === "learners" || page === "enrollments") return <><Header eyebrow="ADMIN / ACCESS OVERSIGHT" heading={title} text="Education-scoped learner and enrollment oversight. Personal data is not exposed in this prototype."/><section className={s.panel}><div className={s.noticeRow}><Users size={18}/><div><b>Sample learner cohort</b><small>Access state: Illustrative only</small></div><span className={s.status}>Sample</span></div><Empty label={t.empty}/></section></>;
    if (page === "catalogue" || page === "exams" || page === "certificates") return <><Header eyebrow="ADMIN / GOVERNANCE" heading={title} text="Review course quality, exam policy, result publication and certificate complaints."/><section className={s.panel}>{["Pending content review","Published course status","Assessment eligibility rules","Manual grading release","Certificate completion rules","Learner complaint queue"].map(x=><div className={s.noticeRow} key={x}><ShieldCheck size={17}/><div><b>{x}</b><small>Sample governance record · No live action</small></div><button onClick={notify}>Review</button></div>)}</section></>;
    return <><Header eyebrow="ADMIN / REPORTING" heading={title} text="Analytics are illustrative; production reporting must use verified Education records."/><div className={s.metrics}><Metric icon={BookOpen} value="48" label={t.activeCourses}/><Metric icon={Users} value="1,240" label={t.activeLearners}/><Metric icon={Activity} value="68%" label={t.completionRate}/><Metric icon={Award} value="214" label={t.certificates}/></div><Empty label={t.empty}/></>;
  };

  return <div className={s.app} dir={lang==="am"?"rtl":"ltr"}>
    <div className={s.topbar}><a href={"/"+lang+"/ui-preview"} className={s.back}><ChevronLeft size={16}/> ZIKA</a><div className={s.brand}><span className={s.logo}>Z</span><div><b>{t.brand}</b><small>{t.tagline}</small></div></div><div className={s.topRight}><span className={s.samplePill}>{t.preview}</span><a href={"/"+(lang==="am"?"en":"am")+"/education-preview"}>{lang==="am"?"EN":"አማ"}</a><button aria-label="Notifications" onClick={()=>go("notifications")}><Bell size={17}/></button></div></div>
    <div className={s.noticeBar}><span><Sparkles size={14}/>{t.sample}</span><span>{t.noBackend}</span></div>
    <div className={s.shell}>
      <aside className={s.sidebar}><div className={s.roleTitle}><small>EDUCATION WORKSPACE</small><b>{t.menu}</b></div><div className={s.roleSwitch}>{(["student","instructor","admin"] as Role[]).map(r=><button key={r} className={role===r?s.roleActive:""} onClick={()=>{setRole(r);setPage("overview");}}>{r==="student"?<GraduationCap size={15}/>:r==="instructor"?<BookOpen size={15}/>:<ShieldCheck size={15}/>} {t[r]}</button>)}</div><div className={s.navList}>{nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={page===item.id?s.navActive:""} onClick={()=>go(item.id)}><Icon size={16}/><span>{translate(role,item.id,lang)}</span>{page===item.id&&<i/>}</button>;})}</div><div className={s.sidebarFoot}><span className={s.avatar}>DA</span><div><b>{role==="student"?"Dawit Alemu":role==="instructor"?"Instructor preview":"Education Admin"}</b><small>{role==="student"?"Student account":role==="instructor"?"Approval pending":"Restricted admin view"}</small></div><ChevronDown size={14}/></div></aside>
      <main className={s.main}><div className={s.breadcrumb}><span>EDUCATION</span><ChevronRight size={13}/><b>{title}</b><div><button onClick={()=>setNotice(t.notice)}><CircleHelp size={15}/></button><button onClick={()=>setNotice(t.notice)}><Settings size={15}/></button></div></div><div className={s.content}>{role==="student"?studentContent():role==="instructor"?instructorContent():adminContent()}</div><footer className={s.footer}>ZIKA EDUCATION <span>DEMO WORKSPACE · {lang.toUpperCase()}</span></footer></main>
    </div>
    {notice&&<div className={s.toast}><CheckCircle2 size={16}/>{notice}<button onClick={()=>setNotice("")}><X size={15}/></button></div>}
  </div>;
}
