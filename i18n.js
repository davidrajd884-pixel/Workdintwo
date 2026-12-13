// =========================================================
// WORKDIN — Bilingual English / Telugu Translation Engine
// =========================================================

const WORKDIN_TRANSLATIONS = {
    en: {
        // Brand & Nav
        brand_tagline: "Skilled Hands, Trusted Work",
        nav_home: "Home",
        nav_search: "Find Workers",
        nav_search_short: "Search",
        nav_register: "Register",
        nav_account: "My Account",
        nav_account_short: "Account",
        free_pill: "100% Free",
        nav_join_worker: "Join as Worker",
        nav_back_search: "Back to Search",
        nav_already_reg: "Already Registered?",
        nav_new_profile: "New Profile",
        lang_btn_label: "తెలుగు",
        lang_btn_title: "Switch website language to Telugu",

        // Home Hero
        hero_badge: "100% Free Platform • Zero Middlemen • Direct Call & WhatsApp",
        hero_title_1: "Find Skilled Workers",
        hero_title_2: "Near You.",
        hero_subtitle: "WORKDIN helps local households and rural communities discover nearby electricians, plumbers, masons, carpenters, and skilled professionals — completely free for workers and customers.",
        hero_ph_search: "Search worker name or skill (e.g. Electrician, Mason)",
        hero_ph_location: "Village, town, or area...",
        hero_btn_search: "Search Workers",
        hero_btn_browse: "Browse All Workers",
        hero_btn_register: "Register Free as a Worker",
        stat_zero_fee: "Commission or Fees",
        stat_registered: "Registered Workers",
        stat_direct: "Phone & WhatsApp",
        stat_direct_bold: "Direct",

        // Categories
        cat_all: "All Skills",
        cat_more: "All Categories",
        prof_Electrician: "Electrician",
        prof_Plumber: "Plumber",
        prof_Carpenter: "Carpenter",
        prof_Mason: "Mason",
        prof_Painter: "Painter",
        prof_Welder: "Welder",
        prof_Mechanic: "Mechanic",
        "prof_AC Technician": "AC Technician",
        prof_Driver: "Driver",
        prof_Gardener: "Gardener",
        prof_Tailor: "Tailor",
        prof_Cleaner: "Cleaner",
        "prof_Tile Worker": "Tile Worker",
        prof_Blacksmith: "Blacksmith",
        "prof_Water Supplier": "Water Supplier",
        prof_Cook: "Cook",
        "prof_Security Guard": "Security Guard",
        "prof_House Keeper": "House Keeper",
        "prof_Farm Worker": "Farm Worker",

        // Home Featured & Sections
        featured_eyebrow: "Community Professionals",
        featured_title: "Featured Skilled Workers",
        featured_title_cat: "{cat}s Near You",
        featured_desc: "Real profiles registered on WORKDIN. Call or message them directly with zero booking fees.",
        btn_explore_all: "Explore All Workers",
        how_eyebrow: "Simple Process",
        how_title: "How WORKDIN Works",
        how_desc: "Built so anyone in a village, town, or city can hire or get hired in under a minute.",
        step1_title: "Search Skill & Location",
        step1_desc: "Enter the service you need and your village or town name, or tap any profession shortcut to browse nearby workers.",
        step2_title: "Review Profiles & Photos",
        step2_desc: "Check real ratings, previous work photos uploaded by the worker, and honest customer feedback before reaching out.",
        step3_title: "Call or WhatsApp Free",
        step3_desc: "Contact the worker directly by phone or WhatsApp. No login required for customers and zero platform charges ever.",
        trust_badge: "Built for Rural & Local Communities",
        trust_title: "Empowering Skilled Workers to Earn Directly Without Middlemen",
        trust_desc: "Whether you are an experienced mason in a village or an electrician in town, create your free profile in two minutes and start receiving direct calls from customers near you.",
        trust_cta_reg: "Create Free Worker Profile",
        trust_cta_acct: "Manage My Account",
        trust_p1_t: "100% Free Forever",
        trust_p1_d: "No registration fee, no lead charges, and no hidden cuts.",
        trust_p2_t: "Real Community Ratings",
        trust_p2_d: "Authentic customer reviews help great workers stand out.",
        trust_p3_t: "Work Photo Proof",
        trust_p3_d: "Workers showcase photos of their real completed projects.",
        trust_p4_t: "Fast on Any Phone",
        trust_p4_d: "Lightweight mobile-first pages designed for everyday Android phones.",

        // Footer
        footer_desc: "A free local marketplace connecting rural workers, skilled tradespeople, and local customers directly.",
        footer_col_market: "Marketplace",
        footer_col_trades: "Popular Trades",
        footer_col_promise: "Platform Promise",
        footer_free_reg: "Free Registration",
        footer_direct_contact: "Direct Call & WhatsApp",
        footer_edit_anytime: "Edit Profile Anytime",
        footer_copy: "© 2026 WORKDIN. Free Local Worker Marketplace.",
        footer_right: "Connecting Communities Directly",

        // Worker Cards & Empty States
        card_verified: "Verified",
        card_verified_worker: "Verified Worker",
        card_new: "New",
        card_review_one: "(1 review)",
        card_review_many: "({n} reviews)",
        card_jobs: "{n}+ Jobs",
        card_call: "Call",
        card_whatsapp: "WhatsApp",
        card_view_profile: "View Profile",
        empty_reset: "Reset Filters",
        empty_register: "Register as Worker",
        empty_home_title: "No Workers Registered Yet",
        empty_home_msg: "Be the first skilled worker to join WORKDIN for free.",
        empty_cat_title: "No {cat}s Found Yet",
        empty_cat_msg: "No {cat} profiles registered yet. Browse all workers or register your profile free.",
        empty_search_title: "No Matching Workers Found",
        empty_search_msg: "We couldn't find a worker matching those filters. Try clearing a filter or searching a nearby town.",
        err_conn_title: "Unable to load workers right now",
        err_conn_msg: "Please check your internet connection and refresh the page.",

        // Search Page
        search_badge: "Worker Discovery",
        search_title: "Find Local Professionals",
        search_desc: "Search by worker name, trade, or village/town — then call or message on WhatsApp for free.",
        search_ph_kw: "Search name, skill, or description...",
        search_ph_loc: "Filter by village or town...",
        search_all_prof: "All Professions",
        search_btn_reset: "Reset",
        search_sort_label: "Sort by:",
        sort_recommended: "Recommended",
        sort_rating: "Highest Rated",
        sort_reviews: "Most Reviewed",
        sort_newest: "Newest First",
        results_loading: "Loading workers...",
        results_one: "1 Skilled Worker Found",
        results_many: "{n} Skilled Workers Found",

        // Profile Page
        profile_all_workers: "All Workers",
        profile_title: "Worker Profile",
        profile_edit: "Edit Profile",
        profile_delete: "Delete",
        profile_reviews_label_one: "1 Review",
        profile_reviews_label_many: "{n} Reviews",
        profile_jobs_completed: "Jobs Completed",
        profile_direct_contact: "Direct Contact",
        profile_free_label: "Free",
        profile_cta_call: "Call Worker Now",
        profile_cta_wa: "Chat on WhatsApp",
        profile_about_eyebrow: "Experience & Skills",
        profile_about_title: "About This Worker",
        profile_about_empty: "No description provided yet.",
        profile_gallery_eyebrow: "Work Portfolio",
        profile_gallery_title: "Previous Work Gallery",
        profile_gallery_empty: "No previous work photos uploaded yet.",
        profile_gallery_upload: "Upload Previous Work Photos",
        profile_gallery_hint: "JPG, PNG, or WEBP — tap to add photos to this portfolio",
        profile_reviews_eyebrow: "Verified Feedback",
        profile_reviews_title: "Ratings & Customer Reviews",
        profile_reviews_empty: "No customer reviews yet. Be the first to review!",
        profile_write_eyebrow: "Share Feedback",
        profile_write_title: "Write a Review",
        profile_rev_name: "Your Name (Optional)",
        profile_rev_name_ph: "Enter your name",
        profile_rev_rating: "Your Rating",
        profile_rate_5: "5 Stars — Excellent Work",
        profile_rate_4: "4 Stars — Very Good",
        profile_rate_3: "3 Stars — Good",
        profile_rate_2: "2 Stars — Fair",
        profile_rate_1: "1 Star — Poor",
        profile_rev_exp: "Your Experience",
        profile_rev_exp_ph: "How was the worker's quality, punctuality, and pricing?",
        profile_rev_submit: "Submit Review",

        // Profile Modals
        modal_pwd_title: "Verify Profile Password",
        modal_pwd_desc: "Enter the password created when registering this worker profile.",
        modal_pwd_label: "Profile Password",
        modal_pwd_ph: "Enter your password",
        modal_cancel: "Cancel",
        modal_verify: "Verify & Continue",
        modal_edit_title: "Edit Worker Profile",
        modal_save: "Save Changes",
        modal_del_title: "Delete Profile",
        modal_del_desc: "Are you sure you want to permanently delete this worker profile? This action cannot be undone.",
        modal_del_confirm: "Delete Permanently",

        // Register Page
        reg_badge: "Free Worker Registration",
        reg_title: "Create Your Free Worker Profile",
        reg_desc: "Get discovered by local customers in your village or town — zero fees, zero commission, direct calls.",
        reg_card_title: "Worker Details",
        reg_card_sub: "Fill in your details below so customers near you can reach you directly.",
        lbl_fullname: "Full Name",
        ph_fullname: "e.g. Ramesh Kumar",
        lbl_profession: "Profession / Skill",
        ph_profession: "Select a profession or type your own",
        hint_profession: "Not listed? Simply type your custom profession above.",
        lbl_location: "Village / Town / Area",
        ph_location: "e.g. Rampur, Sector 4, or District name",
        lbl_phone: "Mobile Number",
        ph_phone: "10-digit mobile number",
        lbl_whatsapp: "WhatsApp Number",
        ph_whatsapp: "10-digit WhatsApp number",
        lbl_same_mobile: "Same as mobile number",
        lbl_about: "About Your Work (Optional)",
        ph_about: "Share your years of experience, tools, or specialties...",
        lbl_password: "Create Profile Password",
        ph_password: "At least 4 characters (used to edit My Account)",
        lbl_photo: "Profile Photo (Optional)",
        btn_choose_photo: "Choose Photo",
        btn_remove_photo: "Remove",
        hint_photo: "A clear face photo builds customer trust. Automatically optimized for fast upload.",
        btn_register_submit: "Register Worker — 100% Free",
        why_badge: "Why Join WORKDIN?",
        why_title: "Grow Your Local Work & Income",
        why_1_t: "Direct Customer Calls",
        why_1_d: "Customers call or WhatsApp you directly without any middleman.",
        why_2_t: "100% Free Forever",
        why_2_d: "Keep 100% of what you earn. No registration fee or commission.",
        why_3_t: "Showcase Your Work",
        why_3_d: "Upload photos of previous jobs and collect honest customer reviews.",
        why_4_t: "Edit Anytime in My Account",
        why_4_d: "Update your location, mobile number, or profession whenever you need.",
        why_existing_q: "Already created a profile earlier?",
        why_goto_acct: "Go to My Account",

        // Account Page
        acct_badge: "Worker Dashboard",
        acct_title: "My WORKDIN Account",
        acct_desc: "Update your details, upload photos of your work, check customer reviews, or manage your profile anytime.",
        login_title: "Worker Account Sign In",
        login_sub: "Enter the mobile number and password you used during registration.",
        login_phone: "Registered Mobile Number",
        login_pwd: "Profile Password",
        login_pwd_ph: "Enter your profile password",
        login_btn: "Open My Dashboard",
        login_no_acct: "Don't have a worker profile yet?",
        login_reg_link: "Register Free",
        tab_profile: "Edit Profile",
        tab_photos: "Work Photos",
        tab_reviews: "Ratings & Reviews",
        tab_security: "Account & Delete",
        btn_view_public: "View Public Profile",
        btn_signout: "Sign Out",
        acct_edit_title: "Edit Profile Information",
        acct_edit_sub: "Keep your profession, location, and mobile number up to date.",
        btn_change_photo: "Change Photo",
        hint_portrait: "Recommended: clear portrait photo.",
        lbl_jobs_completed: "Jobs Completed",
        btn_save_profile: "Save Profile Changes",
        acct_photos_title: "Previous Work Photos",
        acct_photos_sub: "Upload photos of your finished work so customers trust your craftsmanship.",
        acct_photos_drop: "Tap to Upload Work Photos",
        acct_photos_hint: "Select one or more JPG/PNG images",
        acct_photos_empty: "You haven't uploaded any previous work photos yet.",
        acct_reviews_title: "Your Ratings & Customer Reviews",
        acct_reviews_sub: "Feedback submitted by customers on your WORKDIN profile.",
        acct_reviews_empty: "No customer reviews yet. Share your profile link with satisfied customers to build trust.",
        acct_pwd_title: "Change Profile Password",
        acct_pwd_sub: "Update the password used to access your WORKDIN account.",
        lbl_cur_pwd: "Current Password",
        lbl_new_pwd: "New Password",
        btn_update_pwd: "Update Password",
        acct_del_title: "Delete Worker Profile",
        acct_del_desc: "Permanently remove your profile, photos, and reviews from WORKDIN. You can always register again later for free.",
        btn_del_profile: "Delete My Profile",
        acct_del_modal_title: "Confirm Profile Deletion",
        acct_del_modal_desc: "Are you sure you want to permanently delete your worker profile? All your gallery photos and customer reviews will be removed.",
        btn_keep_profile: "Keep Profile",
        btn_yes_delete: "Yes, Delete Permanently",

        // Validation & Toast Messages
        err_name: "Please enter your full name.",
        err_prof: "Please select or type your profession.",
        err_loc: "Please enter your village or town.",
        err_phone: "Enter a valid 10-digit mobile number.",
        err_wa: "Enter a valid 10-digit WhatsApp number.",
        err_pwd_len: "Password must be at least 4 characters.",
        toast_fix_fields: "Please fix the highlighted fields.",
        toast_dup_worker: "A worker with this mobile number or profile already exists.",
        toast_reg_ok: "Registration successful! Your profile is now live.",
        toast_reg_fail: "Registration failed. Please try again.",
        toast_prof_updated: "Profile updated successfully!",
        toast_prof_deleted: "Profile deleted.",
        toast_pwd_wrong: "Incorrect profile password.",
        toast_rev_empty: "Please write a review before submitting.",
        toast_rev_ok: "Thank you! Your review has been published.",
        toast_photos_uploading: "Uploading photos...",
        toast_photos_ok: "Work photos added!",
        toast_photo_removed: "Photo removed.",
        toast_signed_out: "Signed out of My Account."
    },

    te: {
        // Brand & Nav
        brand_tagline: "నైపుణ్య చేతులు, నమ్మకమైన పని",
        nav_home: "హోమ్",
        nav_search: "కార్మికులను వెతకండి",
        nav_search_short: "వెతకండి",
        nav_register: "నమోదు",
        nav_account: "నా ఖాతా",
        nav_account_short: "ఖాతా",
        free_pill: "100% ఉచితం",
        nav_join_worker: "కార్మికునిగా చేరండి",
        nav_back_search: "వెతుకుట page కి",
        nav_already_reg: "ఇప్పటికే నమోదు చేశారా?",
        nav_new_profile: "కొత్త ప్రొఫైల్",
        lang_btn_label: "English",
        lang_btn_title: "Switch website language to English",

        // Home Hero
        hero_badge: "100% ఉచిత వేదిక • మధ్యవర్తులు లేరు • నేరుగా కాల్ & వాట్సాప్",
        hero_title_1: "మీ దగ్గరలోని నైపుణ్య కార్మికులను",
        hero_title_2: "సులభంగా కనుగొనండి.",
        hero_subtitle: "గ్రామాలు మరియు పట్టణాల్లోని ప్రజలు ఎలక్ట్రీషియన్లు, ప్లంబర్లు, మేస్త్రీలు, వడ్రంగులు మరియు ఇతర నైపుణ్య కార్మికులను పూర్తిగా ఉచితంగా సంప్రదించడానికి WORKDIN సహాయపడుతుంది.",
        hero_ph_search: "పేరు లేదా పని ద్వారా వెతకండి (ఉదా. ఎలక్ట్రీషియన్, మేస్త్రీ)",
        hero_ph_location: "గ్రామం, పట్టణం లేదా ప్రాంతం...",
        hero_btn_search: "కార్మికులను వెతకండి",
        hero_btn_browse: "అందరు కార్మికులను చూడండి",
        hero_btn_register: "ఉచితంగా కార్మికునిగా నమోదు చేయండి",
        stat_zero_fee: "కమీషన్ లేదా ఫీజు లేదు",
        stat_registered: "నమోదైన కార్మికులు",
        stat_direct: "ఫోన్ & వాట్సాప్",
        stat_direct_bold: "నేరుగా",

        // Categories
        cat_all: "అన్ని పనులు",
        cat_more: "అన్ని విభాగాలు",
        prof_Electrician: "ఎలక్ట్రీషియన్",
        prof_Plumber: "ప్లంబర్",
        prof_Carpenter: "వడ్రంగి",
        prof_Mason: "మేస్త్రీ",
        prof_Painter: "పెయింటర్",
        prof_Welder: "వెల్డర్",
        prof_Mechanic: "మెకానిక్",
        "prof_AC Technician": "ఏసీ టెక్నీషియన్",
        prof_Driver: "డ్రైవర్",
        prof_Gardener: "తోటమాలి",
        prof_Tailor: "టైలర్",
        prof_Cleaner: "క్లీనర్",
        "prof_Tile Worker": "టైల్స్ పనివారు",
        prof_Blacksmith: "కమ్మరి",
        "prof_Water Supplier": "నీటి సరఫరాదారు",
        prof_Cook: "వంట మనిషి",
        "prof_Security Guard": "సెక్యూరిటీ గార్డ్",
        "prof_House Keeper": "హౌస్ కీపర్",
        "prof_Farm Worker": "వ్యవసాయ కార్మికుడు",

        // Home Featured & Sections
        featured_eyebrow: "స్థానిక నైపుణ్య నిపుణులు",
        featured_title: "ప్రముఖ నైపుణ్య కార్మికులు",
        featured_title_cat: "మీ దగ్గరలోని {cat}",
        featured_desc: "WORKDIN లో నమోదైన అసలైన ప్రొఫైల్స్. ఎలాంటి ఛార్జీలు లేకుండా నేరుగా కాల్ లేదా మెసేజ్ చేయండి.",
        btn_explore_all: "అందరినీ చూడండి",
        how_eyebrow: "సులభమైన విధానం",
        how_title: "WORKDIN ఎలా పనిచేస్తుంది",
        how_desc: "గ్రామం, పట్టణం లేదా నగరంలో ఎవరైనా ఒక్క నిమిషంలో పనివారిని కనుగొనడానికి లేదా పని పొందడానికి రూపొందించబడింది.",
        step1_title: "పని & ప్రాంతాన్ని వెతకండి",
        step1_desc: "మీకు కావలసిన పని మరియు మీ గ్రామం లేదా పట్టణం పేరు నమోదు చేయండి లేదా పైన ఉన్న పని విభాగాన్ని ఎంచుకోండి.",
        step2_title: "ప్రొఫైల్ & ఫోటోలు చూడండి",
        step2_desc: "కాల్ చేసే ముందు కార్మికుని రేటింగ్‌లు, వారు చేసిన పాత పనుల ఫోటోలు మరియు కస్టమర్ సమీక్షలు చూడండి.",
        step3_title: "ఉచితంగా కాల్ లేదా వాట్సాప్ చేయండి",
        step3_desc: "నేరుగా ఫోన్ లేదా వాట్సాప్ ద్వారా మాట్లాడండి. కస్టమర్లకు లాగిన్ అవసరం లేదు, ఎటువంటి రుసుము లేదు.",
        trust_badge: "గ్రామీణ & స్థానిక ప్రజల కోసం",
        trust_title: "మధ్యవర్తులు లేకుండా కార్మికులు నేరుగా సంపాదించే వేదిక",
        trust_desc: "మీరు గ్రామంలో అనుభవజ్ఞుడైన మేస్త్రీ అయినా లేదా పట్టణంలో ఎలక్ట్రీషియన్ అయినా, రెండు నిమిషాల్లో ఉచిత ప్రొఫైల్ క్రియేట్ చేసి నేరుగా కస్టమర్ల నుండి కాల్స్ పొందండి.",
        trust_cta_reg: "ఉచిత ప్రొఫైల్ సృష్టించండి",
        trust_cta_acct: "నా ఖాతాను నిర్వహించండి",
        trust_p1_t: "ఎప్పటికీ 100% ఉచితం",
        trust_p1_d: "నమోదు ఫీజు లేదు, కమీషన్ లేదు, దాచిన ఖర్చులు లేవు.",
        trust_p2_t: "నిజమైన కస్టమర్ రేటింగ్‌లు",
        trust_p2_d: "మంచి పనికి కస్టమర్లు ఇచ్చే సమీక్షలు మీకు మరింత పని తెస్తాయి.",
        trust_p3_t: "పాత పనుల ఫోటోలు",
        trust_p3_d: "కార్మికులు తాము పూర్తి చేసిన పనుల ఫోటోలను చూపించవచ్చు.",
        trust_p4_t: "ఏ ఫోన్‌లోనైనా వేగంగా",
        trust_p4_d: "సాధారణ ఆండ్రాయిడ్ ఫోన్లలో కూడా వేగంగా పనిచేసేలా రూపొందించబడింది.",

        // Footer
        footer_desc: "గ్రామీణ కార్మికులు, నైపుణ్య నిపుణులు మరియు స్థానిక కస్టమర్లను నేరుగా కలిపే ఉచిత వేదిక.",
        footer_col_market: "మార్కెట్‌ప్లేస్",
        footer_col_trades: "ప్రధాన పనులు",
        footer_col_promise: "మా హామీ",
        footer_free_reg: "ఉచిత నమోదు",
        footer_direct_contact: "నేరుగా కాల్ & వాట్సాప్",
        footer_edit_anytime: "ఎప్పుడైనా వివరాలు మార్చుకోండి",
        footer_copy: "© 2026 WORKDIN. ఉచిత స్థానిక కార్మికుల వేదిక.",
        footer_right: "ప్రజలను నేరుగా కలుపుతోంది",

        // Worker Cards & Empty States
        card_verified: "ధృవీకరించబడింది",
        card_verified_worker: "ధృవీకరించబడిన కార్మికుడు",
        card_new: "కొత్తది",
        card_review_one: "(1 సమీక్ష)",
        card_review_many: "({n} సమీక్షలు)",
        card_jobs: "{n}+ పనులు",
        card_call: "కాల్ చేయండి",
        card_whatsapp: "వాట్సాప్",
        card_view_profile: "ప్రొఫైల్ చూడండి",
        empty_reset: "ఫిల్టర్లు తొలగించండి",
        empty_register: "కార్మికునిగా నమోదు చేయండి",
        empty_home_title: "ఇంకా కార్మికులు నమోదు కాలేదు",
        empty_home_msg: "WORKDIN లో ఉచితంగా చేరే మొదటి నైపుణ్య కార్మికుడు మీరే అవ్వండి.",
        empty_cat_title: "{cat} ఇంకా నమోదు కాలేదు",
        empty_cat_msg: "ఈ విభాగంలో ఇంకా ప్రొఫైల్స్ లేవు. అందరినీ చూడండి లేదా మీ ప్రొఫైల్ ఉచితంగా నమోదు చేయండి.",
        empty_search_title: "సరిపోయే కార్మికులు కనబడలేదు",
        empty_search_msg: "మీరు వెతికిన ఫిల్టర్లకు కార్మికులు లేరు. ఫిల్టర్లను తొలగించి లేదా సమీప పట్టణంతో వెతకండి.",
        err_conn_title: "కార్మికుల వివరాలు లోడ్ కాలేదు",
        err_conn_msg: "దయచేసి మీ ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",

        // Search Page
        search_badge: "కార్మికుల అన్వేషణ",
        search_title: "స్థానిక నిపుణులను కనుగొనండి",
        search_desc: "పేరు, పని లేదా గ్రామం/పట్టణం ద్వారా వెతకండి — ఆపై ఉచితంగా కాల్ లేదా వాట్సాప్ చేయండి.",
        search_ph_kw: "పేరు, పని లేదా వివరాలు వెతకండి...",
        search_ph_loc: "గ్రామం లేదా పట్టణం ద్వారా వెతకండి...",
        search_all_prof: "అన్ని పనులు",
        search_btn_reset: "రీసెట్",
        search_sort_label: "క్రమం:",
        sort_recommended: "సూచించినవి",
        sort_rating: "అత్యధిక రేటింగ్",
        sort_reviews: "ఎక్కువ సమీక్షలు",
        sort_newest: "కొత్తవి ముందుగా",
        results_loading: "కార్మికులను లోడ్ చేస్తోంది...",
        results_one: "1 నైపుణ్య కార్మికుడు దొరికారు",
        results_many: "{n} నైపుణ్య కార్మికులు దొరికారు",

        // Profile Page
        profile_all_workers: "అందరు కార్మికులు",
        profile_title: "కార్మికుని ప్రొఫైల్",
        profile_edit: "మార్చుకోండి",
        profile_delete: "తొలగించు",
        profile_reviews_label_one: "1 సమీక్ష",
        profile_reviews_label_many: "{n} సమీక్షలు",
        profile_jobs_completed: "పూర్తయిన పనులు",
        profile_direct_contact: "నేరుగా సంప్రదించండి",
        profile_free_label: "ఉచితం",
        profile_cta_call: "ఇప్పుడే కాల్ చేయండి",
        profile_cta_wa: "వాట్సాప్‌లో మాట్లాడండి",
        profile_about_eyebrow: "అనుభవం & నైపుణ్యం",
        profile_about_title: "కార్మికుని గురించి",
        profile_about_empty: "వివరణ ఇంకా జోడించబడలేదు.",
        profile_gallery_eyebrow: "పనుల పోర్ట్‌ఫోలియో",
        profile_gallery_title: "మునుపటి పనుల ఫోటోలు",
        profile_gallery_empty: "ఇంకా పాత పనుల ఫోటోలు అప్‌లోడ్ చేయలేదు.",
        profile_gallery_upload: "పాత పనుల ఫోటోలను అప్‌లోడ్ చేయండి",
        profile_gallery_hint: "JPG, PNG, లేదా WEBP — ఫోటోలను జోడించడానికి నొక్కండి",
        profile_reviews_eyebrow: "కస్టమర్ అభిప్రాయాలు",
        profile_reviews_title: "రేటింగ్‌లు & కస్టమర్ సమీక్షలు",
        profile_reviews_empty: "ఇంకా సమీక్షలు లేవు. మొదటి సమీక్ష మీరే ఇవ్వండి!",
        profile_write_eyebrow: "మీ అభిప్రాయం",
        profile_write_title: "సమీక్ష రాయండి",
        profile_rev_name: "మీ పేరు (ఐచ్ఛికం)",
        profile_rev_name_ph: "మీ పేరు రాయండి",
        profile_rev_rating: "మీ రేటింగ్",
        profile_rate_5: "5 నక్షత్రాలు — అద్భుతం",
        profile_rate_4: "4 నక్షత్రాలు — చాలా బాగుంది",
        profile_rate_3: "3 నక్షత్రాలు — బాగుంది",
        profile_rate_2: "2 నక్షత్రాలు — పర్వాలేదు",
        profile_rate_1: "1 నక్షత్రం — బాగోలేదు",
        profile_rev_exp: "మీ అనుభవం",
        profile_rev_exp_ph: "పని నాణ్యత, సమయపాలన మరియు ధర ఎలా ఉందో రాయండి...",
        profile_rev_submit: "సమీక్ష పంపండి",

        // Profile Modals
        modal_pwd_title: "ప్రొఫైల్ పాస్‌వర్డ్ నిర్ధారించండి",
        modal_pwd_desc: "ఈ ప్రొఫైల్ నమోదు చేసినప్పుడు మీరు పెట్టుకున్న పాస్‌వర్డ్ నమోదు చేయండి.",
        modal_pwd_label: "ప్రొఫైల్ పాస్‌వర్డ్",
        modal_pwd_ph: "మీ పాస్‌వర్డ్ నమోదు చేయండి",
        modal_cancel: "రద్దు చేయి",
        modal_verify: "నిర్ధారించి కొనసాగండి",
        modal_edit_title: "ప్రొఫైల్ మార్చుకోండి",
        modal_save: "మార్పులు సేవ్ చేయండి",
        modal_del_title: "ప్రొఫైల్ తొలగించండి",
        modal_del_desc: "మీరు నిజంగా ఈ కార్మికుని ప్రొఫైల్‌ను శాశ్వతంగా తొలగించాలనుకుంటున్నారా? దీన్ని తిరిగి పొందలేము.",
        modal_del_confirm: "శాశ్వతంగా తొలగించు",

        // Register Page
        reg_badge: "ఉచిత కార్మికుల నమోదు",
        reg_title: "మీ ఉచిత కార్మికుని ప్రొఫైల్ సృష్టించండి",
        reg_desc: "మీ గ్రామం లేదా పట్టణంలోని కస్టమర్లకు కనిపించండి — ఫీజు లేదు, కమీషన్ లేదు, నేరుగా కాల్స్.",
        reg_card_title: "కార్మికుని వివరాలు",
        reg_card_sub: "కస్టమర్లు మిమ్మల్ని నేరుగా సంప్రదించడానికి కింది వివరాలు నమోదు చేయండి.",
        lbl_fullname: "పూర్తి పేరు",
        ph_fullname: "ఉదా. రమేష్ కుమార్",
        lbl_profession: "వృత్తి / పని",
        ph_profession: "పని ఎంచుకోండి లేదా మీరే టైప్ చేయండి",
        hint_profession: "జాబితాలో లేకపోతే పైన మీ పని పేరు టైప్ చేయండి.",
        lbl_location: "గ్రామం / పట్టణం / ప్రాంతం",
        ph_location: "ఉదా. రాంపూర్, పట్టణం లేదా జిల్లా పేరు",
        lbl_phone: "మొబైల్ నంబర్",
        ph_phone: "10 అంకెల మొబైల్ నంబర్",
        lbl_whatsapp: "వాట్సాప్ నంబర్",
        ph_whatsapp: "10 అంకెల వాట్సాప్ నంబర్",
        lbl_same_mobile: "మొబైల్ నంబర్‌తో సమానం",
        lbl_about: "మీ పని గురించి (ఐచ్ఛికం)",
        ph_about: "మీ అనుభవం, పనిముట్లు లేదా ప్రత్యేకతల గురించి రాయండి...",
        lbl_password: "ప్రొఫైల్ పాస్‌వర్డ్ సృష్టించండి",
        ph_password: "కనీసం 4 అక్షరాలు (ఖాతాను మార్చుకోవడానికి అవసరం)",
        lbl_photo: "ప్రొఫైల్ ఫోటో (ఐచ్ఛికం)",
        btn_choose_photo: "ఫోటో ఎంచుకోండి",
        btn_remove_photo: "తొలగించు",
        hint_photo: "స్పష్టమైన ఫోటో కస్టమర్లలో నమ్మకాన్ని పెంచుతుంది.",
        btn_register_submit: "నమోదు చేయండి — 100% ఉచితం",
        why_badge: "WORKDIN లో ఎందుకు చేరాలి?",
        why_title: "మీ స్థానిక పని & ఆదాయాన్ని పెంచుకోండి",
        why_1_t: "నేరుగా కస్టమర్ కాల్స్",
        why_1_d: "మధ్యవర్తులు లేకుండా కస్టమర్లు మీకు నేరుగా కాల్ లేదా వాట్సాప్ చేస్తారు.",
        why_2_t: "ఎప్పటికీ 100% ఉచితం",
        why_2_d: "మీరు సంపాదించింది పూర్తిగా మీదే. ఎటువంటి కమీషన్ లేదు.",
        why_3_t: "మీ పనిని చూపించండి",
        why_3_d: "మీరు చేసిన పనుల ఫోటోలు అప్‌లోడ్ చేసి కస్టమర్ సమీక్షలు పొందండి.",
        why_4_t: "ఎప్పుడైనా మార్చుకోండి",
        why_4_d: "నా ఖాతా లోకి వెళ్లి మీ ఊరు, నంబర్ లేదా పని వివరాలను మార్చుకోవచ్చు.",
        why_existing_q: "ఇప్పటికే ప్రొఫైల్ నమోదు చేశారా?",
        why_goto_acct: "నా ఖాతాలోకి వెళ్ళండి",

        // Account Page
        acct_badge: "కార్మికుని డాష్‌బోర్డ్",
        acct_title: "నా WORKDIN ఖాతా",
        acct_desc: "మీ వివరాలను మార్చుకోండి, పనుల ఫోటోలు అప్‌లోడ్ చేయండి లేదా కస్టమర్ సమీక్షలను చూడండి.",
        login_title: "కార్మికుని ఖాతా లాగిన్",
        login_sub: "నమోదు చేసినప్పుడు ఉపయోగించిన మొబైల్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
        login_phone: "నమోదైన మొబైల్ నంబర్",
        login_pwd: "ప్రొఫైల్ పాస్‌వర్డ్",
        login_pwd_ph: "మీ ప్రొఫైల్ పాస్‌వర్డ్ నమోదు చేయండి",
        login_btn: "నా డాష్‌బోర్డ్ తెరవండి",
        login_no_acct: "ఇంకా కార్మికుని ప్రొఫైల్ లేదా?",
        login_reg_link: "ఉచితంగా నమోదు చేయండి",
        tab_profile: "ప్రొఫైల్ మార్చు",
        tab_photos: "పనుల ఫోటోలు",
        tab_reviews: "రేటింగ్ & సమీక్షలు",
        tab_security: "ఖాతా & తొలగింపు",
        btn_view_public: "పబ్లిక్ ప్రొఫైల్ చూడండి",
        btn_signout: "లాగ్ అవుట్",
        acct_edit_title: "ప్రొఫైల్ వివరాలను మార్చుకోండి",
        acct_edit_sub: "మీ వృత్తి, ప్రాంతం మరియు మొబైల్ నంబర్‌ను ఎప్పటికప్పుడు అప్‌డేట్ చేయండి.",
        btn_change_photo: "ఫోటో మార్చు",
        hint_portrait: "స్పష్టమైన ముఖ ఫోటో పెట్టండి.",
        lbl_jobs_completed: "పూర్తయిన పనులు",
        btn_save_profile: "మార్పులు సేవ్ చేయండి",
        acct_photos_title: "మునుపటి పనుల ఫోటోలు",
        acct_photos_sub: "కస్టమర్లకు నమ్మకం కలగడానికి మీరు చేసిన పనుల ఫోటోలు అప్‌లోడ్ చేయండి.",
        acct_photos_drop: "ఫోటోలు అప్‌లోడ్ చేయడానికి నొక్కండి",
        acct_photos_hint: "ఒకటి లేదా అంతకంటే ఎక్కువ JPG/PNG ఫోటోలను ఎంచుకోండి",
        acct_photos_empty: "మీరు ఇంకా ఎలాంటి పనుల ఫోటోలను అప్‌లోడ్ చేయలేదు.",
        acct_reviews_title: "మీ రేటింగ్‌లు & కస్టమర్ సమీక్షలు",
        acct_reviews_sub: "మీ ప్రొఫైల్‌పై కస్టమర్లు ఇచ్చిన అభిప్రాయాలు.",
        acct_reviews_empty: "ఇంకా కస్టమర్ సమీక్షలు లేవు. మీ ప్రొఫైల్ లింక్‌ను కస్టమర్లతో పంచుకోండి.",
        acct_pwd_title: "పాస్‌వర్డ్ మార్చుకోండి",
        acct_pwd_sub: "మీ WORKDIN ఖాతా పాస్‌వర్డ్‌ను అప్‌డేట్ చేయండి.",
        lbl_cur_pwd: "ప్రస్తుత పాస్‌వర్డ్",
        lbl_new_pwd: "కొత్త పాస్‌వర్డ్",
        btn_update_pwd: "పాస్‌వర్డ్ మార్చు",
        acct_del_title: "ప్రొఫైల్ తొలగించండి",
        acct_del_desc: "మీ ప్రొఫైల్, ఫోటోలు మరియు సమీక్షలను WORKDIN నుండి శాశ్వతంగా తొలగించండి. మీరు ఎప్పుడైనా మళ్లీ ఉచితంగా నమోదు చేసుకోవచ్చు.",
        btn_del_profile: "నా ప్రొఫైల్ తొలగించు",
        acct_del_modal_title: "తొలగింపును నిర్ధారించండి",
        acct_del_modal_desc: "మీరు నిజంగా మీ కార్మికుని ప్రొఫైల్‌ను శాశ్వతంగా తొలగించాలనుకుంటున్నారా? అన్ని ఫోటోలు మరియు సమీక్షలు తొలగించబడతాయి.",
        btn_keep_profile: "ప్రొఫైల్ ఉంచు",
        btn_yes_delete: "అవును, శాశ్వతంగా తొలగించు",

        // Validation & Toast Messages
        err_name: "దయచేసి మీ పూర్తి పేరు నమోదు చేయండి.",
        err_prof: "దయచేసి మీ వృత్తిని ఎంచుకోండి లేదా రాయండి.",
        err_loc: "దయచేసి మీ గ్రామం లేదా పట్టణం పేరు నమోదు చేయండి.",
        err_phone: "సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
        err_wa: "సరైన 10 అంకెల వాట్సాప్ నంబర్ నమోదు చేయండి.",
        err_pwd_len: "పాస్‌వర్డ్ కనీసం 4 అక్షరాలు ఉండాలి.",
        toast_fix_fields: "దయచేసి ఎరుపు రంగులో ఉన్న వివరాలను సరిచేయండి.",
        toast_dup_worker: "ఈ మొబైల్ నంబర్ లేదా వివరాలతో కార్మికుడు ఇప్పటికే ఉన్నారు.",
        toast_reg_ok: "నమోదు విజయవంతమైంది! మీ ప్రొఫైల్ ఇప్పుడు లైవ్‌లో ఉంది.",
        toast_reg_fail: "నమోదు విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.",
        toast_prof_updated: "ప్రొఫైల్ విజయవంతంగా అప్‌డేట్ చేయబడింది!",
        toast_prof_deleted: "ప్రొఫైల్ తొలగించబడింది.",
        toast_pwd_wrong: "తప్పు పాస్‌వర్డ్.",
        toast_rev_empty: "సమీక్ష పంపే ముందు దయచేసి మీ అభిప్రాయం రాయండి.",
        toast_rev_ok: "ధన్యవాదాలు! మీ సమీక్ష ప్రచురించబడింది.",
        toast_photos_uploading: "ఫోటోలు అప్‌లోడ్ అవుతున్నాయి...",
        toast_photos_ok: "పనుల ఫోటోలు జోడించబడ్డాయి!",
        toast_photo_removed: "ఫోటో తొలగించబడింది.",
        toast_signed_out: "ఖాతా నుండి లాగ్ అవుట్ అయ్యారు."
    }
};

const langListeners = new Set();

function getCurrentLang() {
    const saved = localStorage.getItem("workdin_lang");
    return saved === "te" ? "te" : "en";
}

function t(key, params = {}) {
    const lang = getCurrentLang();
    const dict = WORKDIN_TRANSLATIONS[lang] || WORKDIN_TRANSLATIONS.en;
    let str = dict[key] !== undefined ? dict[key] : (WORKDIN_TRANSLATIONS.en[key] || key);
    Object.keys(params).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), params[k]);
    });
    return str;
}

function translateProfession(prof) {
    if (!prof) return "";
    const lang = getCurrentLang();
    if (lang === "en") return prof;
    const key = `prof_${prof.trim()}`;
    return WORKDIN_TRANSLATIONS.te[key] || prof;
}

function onLanguageChange(fn) {
    if (typeof fn === "function") langListeners.add(fn);
}

function applyLanguage(lang) {
    const normalized = lang === "te" ? "te" : "en";
    localStorage.setItem("workdin_lang", normalized);
    document.documentElement.lang = normalized;

    // Text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key) el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (key) el.setAttribute("placeholder", t(key));
    });

    // Update language toggle button(s)
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
        const label = btn.querySelector(".lang-label");
        if (label) {
            label.textContent = t("lang_btn_label");
        } else {
            btn.textContent = t("lang_btn_label");
        }
        btn.setAttribute("title", t("lang_btn_title"));
        btn.setAttribute("aria-label", t("lang_btn_title"));
    });

    langListeners.forEach((cb) => {
        try {
            cb(normalized);
        } catch (err) {
            console.error(err);
        }
    });
}

function toggleLanguage() {
    const next = getCurrentLang() === "te" ? "en" : "te";
    applyLanguage(next);
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
        btn.addEventListener("click", toggleLanguage);
    });
    applyLanguage(getCurrentLang());
});
