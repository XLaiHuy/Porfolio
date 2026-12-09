import fincopilotCover from '../assets/images/projects/fincopilot-cover.webp';
import fincopilotRadar from '../assets/images/projects/fincopilot-radar.webp';
import fincopilotArch from '../assets/images/projects/fincopilot-arch.webp';
import smartllmCover from '../assets/images/projects/smartllm-cover.webp';
import smartllmPareto from '../assets/images/projects/smartllm-pareto.webp';
import smartllmAblation from '../assets/images/projects/smartllm-ablation.webp';
import acdclipCover from '../assets/images/projects/acdclip-cover.webp';
import acdclipArch from '../assets/images/projects/acdclip-arch.webp';
import acdclipOverallGif from '../assets/images/projects/acdclip-overall.gif';
import signemoCover from '../assets/images/projects/signemo-cover.webp';
import signemoConversation from '../assets/images/projects/signemo-conversation.webp';
import aiboxCover from '../assets/images/projects/aibox-cover.svg';
import aiboxBench from '../assets/images/projects/aibox-bench.svg';
import aiboxMultitaskGif from '../assets/images/projects/aibox-multitask.gif';
import aiboxSyncGif from '../assets/images/projects/aibox-sync.gif';
import airsenseCover from '../assets/images/projects/airsense-cover.webp';
import airsenseSecondary from '../assets/images/projects/airsense-secondary.webp';

import aefHallImg from '../assets/images/aef/aef-kiosks-hall.webp';
import aefDemoImg from '../assets/images/aef/aef-demo-clean.webp';
import aefTeamImg from '../assets/images/aef/aef-team-wef.webp';
import aefSetupImg from '../assets/images/aef/aef-kiosk-setup.webp';
import aefFlowGif from '../assets/images/aef/aef-kiosk-flow.gif';

import milestoneAwardImg from '../assets/images/milestone-award.webp';
import milestoneAwardBg from '../assets/images/milestone-award-bg.webp';
import gppmAwardImg from '../assets/images/gppm-award.webp';
import gppmAwardBg from '../assets/images/gppm-award-bg.webp';
import olpaiStageImg from '../assets/images/olpai-stage.webp';
import olpaiStageBg from '../assets/images/olpai-stage-bg.webp';
import olpaiBadgeImg from '../assets/images/olpai-badge.webp';
import milestoneIndustryImg from '../assets/images/milestone-industry.webp';
import milestoneIndustryBg from '../assets/images/milestone-industry-bg.webp';

export const PROFILE_META = {
  name: 'Phan Cao Huy',
  email: 'phanhuy210925@gmail.com',
  phone: '+84 962 421 550',
  github: 'https://github.com/XLaiHuy',
  linkedin: 'https://www.linkedin.com/in/cao-huy-phan-194195373/',
  resumeUrl: '/resume.pdf',
  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  },
};

export const UI_STRINGS = {
  en: {
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      honors: 'Education',
      contact: 'Contact',
      resume: 'Resume PDF',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchTheme: 'Toggle light / dark theme',
      backToTop: 'Back to top',
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      langSwitch: 'Language switcher',
      mobileNav: 'Mobile navigation',
    },
    cmdPalette: {
      ariaLabel: 'Quick navigation command palette',
      placeholder: 'Search projects, sections, or actions...',
      empty: 'No matching item.',
      triggerHint: 'Quick menu',
      groups: {
        actions: 'Quick Actions',
        projects: 'Projects',
        sections: 'Sections',
      },
      actions: {
        openShowroom: 'View Featured Projects (3D)',
        openGrid: 'Switch to Projects Grid View',
        downloadCv: 'Open Resume PDF',
        copyEmail: 'Copy Email',
        copiedEmail: 'Email copied!',
        switchDark: 'Switch to Dark Theme',
        switchLight: 'Switch to Light Theme',
        switchVi: 'Chuyển sang Tiếng Việt',
        switchEn: 'Switch to English',
      },
    },
    hero: {
      titlePrimary: 'Phan Cao Huy',
      role: 'AI Engineer · Applied LLM, Computer Vision & Edge AI',
      lead:
        'Final-year Computer Science (Honors Program) student at HCMC Open University with AI Engineering internship experience at CyberTech JSC. Focused on Applied AI Engineering—building reliable, resource-efficient LLM and computer vision systems for real-world products across cloud and edge environments.',
      ctaShowroom: 'Explore Projects (6)',
      ctaProjects: 'Grid View (6)',
      ctaResume: 'Download CV',
    },
    about: {
      ariaLabel: 'Highlights',
    },
    stats: [
      { value: '3.41 / 4.0', label: 'CS Honors Program GPA' },
      { value: '6×', label: 'Academic Merit Scholarships' },
      { value: '20 streams', label: 'Concurrent AI on 4GB Jetson' },
      { value: '2,714', label: 'Delegates Served at AEF 2026' },
    ],
    experience: {
      sectionTitle: 'Work Experience',
      company: 'CyberTech JSC',
      role: 'AI Engineer Intern',
      period: 'Oct – Dec 2026',
      chapterLabel: 'Key Deliverables',
      title: 'CyberTech JSC',
      roleLine: 'AI Engineer Intern · Software Development Division (Oct – Dec 2026)',
      summary:
        'Worked on two production projects in the DEV team: scaling multi-camera AI inference on 4GB Jetson edge hardware and supporting live registration and check-in kiosks at AEF 2026.',
      tabs: [
        {
          id: 'aibox',
          step: '01',
          label: 'Edge AI Box (Jetson 4GB)',
          heading: 'Running 20 AI Camera Streams on 4GB Hardware',
          bullets: [
            'Solved unified memory bottlenecks on AI Bridge ABP301 (Jetson Orin Nano 4GB, 10W) across 20 RTSP cameras, lifting total throughput by +162.1% (14.79 → 38.76 FPS) and saving 623 MB of RAM.',
            'Decoded one shared 512×288 substream buffer per camera, filtered static frames on CPU, and captured crisp 1080p snapshots only when vehicles required license plate OCR.',
            'Isolated camera disconnects so one offline stream never stalls others, paired with reliable offline SQLite-to-server syncing verified across 159 automated tests.',
          ],
        },
        {
          id: 'aef',
          step: '02',
          label: 'AEF 2026 × WEF Check-in',
          heading: 'Event Registration & Kiosk Check-in for 2,714 Delegates',
          bullets: [
            'Developed check-in software and provided on-site technical support at Thiskyhall Sala for 2,714 delegates from 27 countries across 16 sessions (co-hosted with WEF).',
            'Built walk-in registration with USB Zebra thermal printing (70×20 mm QR2 badges), separating database approval from printing so staff could reprint immediately without creating duplicates.',
            'Implemented bilingual (VI/EN) Next.js kiosk flows with automatic language switching by badge type and clear 3-state room gate verification.',
          ],
        },
        {
          id: 'hud',
          step: '03',
          label: 'System Flows',
          heading: 'Visual Walkthrough of Field Workflows',
          bullets: [
            'Explore how video frames, offline sync queues, and event badges move through the production pipeline.',
          ],
        },
      ],
      galleryTitle: 'Field Deployment at AEF 2026',
      aiboxGalleryTitle: 'AI Bridge ABP301 — Architecture & Benchmarks',
      aiboxPhotos: [
        {
          src: aiboxCover,
          alt: '4-layer edge video analytics architecture on AI Bridge ABP301',
          caption: '4-layer Jetson Orin Nano 4GB pipeline: shared RTSP substream buffer & zero-loss sync',
        },
        {
          src: aiboxBench,
          alt: '3-stage benchmark chart on AI Bridge ABP301 scaling from 16 to 20 cameras',
          caption: '3-stage benchmark: +162.1% throughput (38.76 FPS) and -623 MB process RAM at 20 streams',
        },
      ],
      photos: [
        {
          src: aefHallImg,
          alt: 'Check-in kiosk array operating inside the AEF 2026 main hall',
          caption: 'Live check-in kiosks inside the AEF 2026 main hall at Thiskyhall Sala',
        },
        {
          src: aefDemoImg,
          alt: 'Engineering team running a pre-event kiosk check-in rehearsal and walkthrough',
          caption: 'Pre-event rehearsal and workflow walkthrough with event organizers',
        },
        {
          src: aefSetupImg,
          alt: 'Engineering team setting up AEF 2026 registration and check-in kiosks on site',
          caption: 'On-site kiosk installation and QR scanner calibration prior to opening day',
        },
        {
          src: aefTeamImg,
          alt: 'Technical support team on opening day of Autumn Economic Forum 2026 co-hosted with WEF',
          caption: 'Opening-day floor support team at Autumn Economic Forum 2026 (with WEF)',
        },
      ],
      camSim: {
        title: 'Workflow Walkthroughs',
        demos: [
          {
            id: 'multitask',
            tabLabel: '1. Edge AI Camera',
            src: aiboxMultitaskGif,
            alt: 'Animated workflow showing license plate OCR, person re-identification, and zone detection on ABP301',
            caption: 'Multi-task edge flow on ABP301: 1080p license plate reading, cross-camera person matching, and zone alerts queued locally.',
          },
          {
            id: 'sync',
            tabLabel: '2. Box → Server Sync',
            src: aiboxSyncGif,
            alt: 'Animated workflow showing offline event syncing from AI Bridge ABP301 to the central server',
            caption: 'Offline-safe delivery: local queue uploads snapshots before confirming messages into the main database and web alerts.',
          },
          {
            id: 'kiosk',
            tabLabel: '3. Badge Printing & Kiosk',
            src: aefFlowGif,
            alt: 'Animated workflow showing AEF 2026 Zebra QR2 badge printing and bilingual check-in kiosk flow',
            caption: 'AEF 2026 check-in flow: independent database save & Zebra thermal printing, lobby kiosk check-in, and session gate checks.',
          },
        ],
      },
    },
    projectsSection: {
      title: 'Selected Projects',
      enterShowroom: '3D View',
      backToCatalog: 'Grid View',
      searchPlaceholder: 'Search by project, stack, or domain...',
      searchLabel: 'Search projects',
      clearSearch: 'Clear search',
      allFilter: 'All (6)',
      featuredFilter: 'Featured (4)',
      featuredBadge: 'Featured',
      resultsCount: 'Showing {n} of {total} projects',
      noResults: 'No matching project found. Try clearing the search or filter.',
      inspectBtn: 'View Details',
      aiSummaryBtn: 'AI TL;DR',
      aiSummaryClose: 'Hide TL;DR',
      aiSummaryMetricsLabel: 'Key Metrics',
      aiSummaryFlowLabel: 'Architecture Flow',
      liveDemoBtn: 'Live Demo',
      githubBtn: 'GitHub',
      domainFilterAria: 'Filter projects by domain',
      showroom: {
        title: 'Featured Projects',
        hallsAria: 'Solution Halls',
        hallTemplate: '{i} / {n}',
        countTemplate: '{n} projects in this group',
        hint: 'Scroll, click cards, drag, or use Arrow keys to browse projects',
        prev: 'Prev',
        next: 'Next',
        close: 'Close',
        tabs: {
          overview: 'Architecture',
          pipeline: 'How It Works',
          metrics: 'Key Results',
        },
        visualLabel: 'Visuals',
        stackLabel: 'Tech Stack',
      },
    },
    skills: {
      title: 'Technical Skills',
      groups: [
        {
          title: 'Languages & Backend',
          icon: 'server',
          items: [
            'Python',
            'TypeScript / JavaScript',
            'FastAPI',
            'Node.js',
            'PostgreSQL / PostGIS',
            'Redis',
            'RabbitMQ & MinIO',
            'React & Next.js',
          ],
        },
        {
          title: 'LLM Applications & Retrieval',
          icon: 'brain',
          items: [
            'Multi-LLM Routing',
            'Hybrid Search (Vector + BM25)',
            'GraphRAG',
            'Function Calling',
            'Structured Output / JSON',
            'Rule-Based Guardrails',
          ],
        },
        {
          title: 'Computer Vision & Multimodal',
          icon: 'camera',
          items: [
            'PyTorch',
            'OpenCLIP',
            'YOLOX & ByteTrack',
            'OSNet Person Re-ID',
            'MediaPipe Face Mesh',
            'PhoWhisper ASR',
            'OCR Pipelines',
          ],
        },
        {
          title: 'Edge AI & Deployment',
          icon: 'cpu',
          items: [
            'NVIDIA Jetson Orin',
            'ONNX Runtime (CUDA / Web)',
            'WebGPU & WebAssembly',
            'Multi-Stream RTSP',
            'SQLite Offline Sync',
            'Docker Compose',
            'Oracle Cloud (OCI)',
            'Playwright & API Testing',
          ],
        },
      ],
    },
    education: {
      title: 'Education & Honors',
      degree: 'B.Sc. in Computer Science (High-Quality Program)',
      faculty: 'School of Advanced Study — Ho Chi Minh City Open University (HCMOU)',
      timeline: '2023 – Expected 2027 · GPA: 3.41 / 4.00',
      linkedInBtn: 'View Certificates on LinkedIn',
      honors: [
        {
          featured: true,
          title: 'Outstanding Academic Achievement Award (2026)',
          detail:
            'Evaluated across 3 semesters (Semesters 2, 3 & 1) — highest GPA across all cohorts in the Computer Science High-Quality Program, School of Advanced Study (awarded per faculty at HCMOU).',
          icon: 'award',
        },
        {
          title: "University Team — Vietnam Student AI Olympiad (OlpAI'26)",
          detail:
            "Member of team HCMOU_FlashAttention — one of two teams representing Ho Chi Minh City Open University at the OlpAI'26 Southern Regional.",
          icon: 'brain',
        },
        {
          title: '6× Academic Merit Scholarships',
          detail: 'Awarded across 6 semesters, including 5 consecutive semesters.',
          icon: 'sparkles',
        },
        {
          title: '3rd Prize — GPPM 2026 Open Source Contest',
          detail: 'Student competition (HCMOU & Citek) with Smart LLM Optimizer.',
          icon: 'chart',
        },
        {
          title: 'EF SET C1 Advanced (64/100)',
          detail: 'English proficiency for technical documentation and engineering collaboration.',
          icon: 'globe',
        },
      ],
      milestonesHeading: 'University & Competition Moments',
      milestones: [
        {
          src: milestoneAwardImg,
          bg: milestoneAwardBg,
          title: '2026 Academic Honors Ceremony — HCMOU',
          caption:
            'Receiving the 2026 Outstanding Academic Achievement Award (highest 3-semester GPA across all cohorts in CS High-Quality Program, School of Advanced Study).',
          alt: 'Phan Cao Huy receiving the 2026 Outstanding Academic Achievement Award on stage at HCMOU',
        },
        {
          src: gppmAwardImg,
          bg: gppmAwardBg,
          title: '3rd Prize — GPPM 2026 Open Source Track (HCMOU × Citek)',
          caption:
            'Awarded 3rd Prize in Track 3 (Open Source Application Development) at GPPM 2026 with Smart LLM Optimizer.',
          alt: 'Team receiving 3rd Prize in Track 3 Open Source Application Development at GPPM 2026 hosted by HCMOU and Citek',
        },
        {
          src: olpaiStageImg,
          bg: olpaiStageBg,
          title: "Vietnam Student AI Olympiad 2026 (OlpAI'26)",
          caption:
            "Team HCMOU_FlashAttention — one of two teams representing HCMC Open University at the OlpAI'26 Southern Regional.",
          alt: "Team HCMOU_FlashAttention on stage at Vietnam Student AI Olympiad 2026 Southern Regional",
          extraPhotos: [
            { src: olpaiStageImg, label: 'Team Stage Photo' },
            { src: olpaiBadgeImg, label: 'Contestant Badge' },
          ],
        },
        {
          src: milestoneIndustryImg,
          bg: milestoneIndustryBg,
          title: 'Industry Visit — Vikki Digital Bank',
          caption: 'Field visit to Galaxy Innovation Hub with the HCMOU Computer Science cohort.',
          alt: 'HCMOU Computer Science students visiting Galaxy Innovation Hub (Vikki Bank)',
        },
      ],
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'Open to AI Engineer roles in Ho Chi Minh City. Feel free to reach out.',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied!',
      emailMe: 'Send Email',
      downloadResume: 'Download CV (PDF)',
      footerNote: '© 2026 Phan Cao Huy',
    },
  },
  vi: {
    nav: {
      experience: 'Kinh nghiệm',
      projects: 'Dự án',
      skills: 'Kỹ năng',
      honors: 'Học vấn',
      contact: 'Liên hệ',
      resume: 'Tải CV',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      switchTheme: 'Đổi giao diện Sáng / Tối',
      backToTop: 'Lên đầu trang',
      skipToContent: 'Chuyển đến nội dung chính',
      primaryNav: 'Điều hướng chính',
      langSwitch: 'Chuyển ngôn ngữ',
      mobileNav: 'Menu di động',
    },
    cmdPalette: {
      ariaLabel: 'Bảng điều hướng nhanh',
      placeholder: 'Tìm dự án, mục trang hoặc thao tác nhanh...',
      empty: 'Không tìm thấy mục phù hợp.',
      triggerHint: 'Mở nhanh',
      groups: {
        actions: 'Thao tác nhanh',
        projects: 'Dự án',
        sections: 'Đi tới mục',
      },
      actions: {
        openShowroom: 'Xem Dự án nổi bật (3D)',
        openGrid: 'Chuyển sang Dạng lưới dự án',
        downloadCv: 'Mở CV mới nhất (PDF)',
        copyEmail: 'Sao chép Email',
        copiedEmail: 'Đã sao chép Email!',
        switchDark: 'Chuyển sang Giao diện Tối',
        switchLight: 'Chuyển sang Giao diện Sáng',
        switchVi: 'Chuyển sang Tiếng Việt',
        switchEn: 'Switch to English',
      },
    },
    hero: {
      titlePrimary: 'Phan Cao Huy',
      role: 'AI Engineer · Hệ thống LLM, Thị giác Máy tính & Edge AI',
      lead:
        'Sinh viên năm cuối ngành Khoa học Máy tính Chất lượng cao tại ĐH Mở TP.HCM, từng thực tập Kỹ sư AI tại CyberTech JSC. Mình định hướng phát triển các hệ thống AI ứng dụng có tính thực tiễn cao — tập trung đưa mô hình ngôn ngữ lớn (LLM) và thị giác máy tính vào sản phẩm vận hành ổn định, chính xác và tối ưu tài nguyên.',
      ctaShowroom: 'Xem Dự án (6)',
      ctaProjects: 'Xem dạng lưới (6)',
      ctaResume: 'Tải CV PDF',
    },
    about: {
      ariaLabel: 'Điểm nhấn nổi bật',
    },
    stats: [
      { value: '3.41 / 4.0', label: 'GPA KHMT Chất lượng cao' },
      { value: '6 kỳ', label: 'Học bổng Khuyến khích học tập' },
      { value: '20 camera', label: 'Xử lý đồng thời trên Jetson 4GB' },
      { value: '2.714', label: 'Đại biểu check-in tại AEF 2026' },
    ],
    experience: {
      sectionTitle: 'Kinh nghiệm làm việc',
      company: 'CyberTech JSC',
      role: 'AI Engineer Intern',
      period: '10/2026 – 12/2026',
      chapterLabel: 'Hạng mục chính',
      title: 'CyberTech JSC',
      roleLine: 'Thực tập sinh Kỹ sư AI · Phòng Phát triển Phần mềm (10/2026 – 12/2026)',
      summary:
        'Tham gia phát triển hai hệ thống thực tế tại phòng DEV: tối ưu xử lý nhiều luồng camera AI trên thiết bị biên Jetson 4GB và vận hành hệ thống đăng ký – Kiosk check-in tại diễn đàn AEF 2026.',
      tabs: [
        {
          id: 'aibox',
          step: '01',
          label: 'Edge AI Box (Jetson 4GB)',
          heading: 'Chạy ổn định 20 luồng Camera AI trên thiết bị 4GB RAM',
          bullets: [
            'Gỡ nghẽn bộ nhớ trên thiết bị biên AI Bridge ABP301 (Jetson Orin Nano 4GB, 10W) ở mức 20 camera RTSP: tăng thông lượng xử lý thêm 162,1% (14,79 → 38,76 FPS) và giảm 623 MB RAM.',
            'Gộp giải mã luồng phụ 512×288 vào một bộ đệm dùng chung, lọc nhanh khung hình đứng yên trên CPU và chỉ chụp ảnh nét 1080p khi có xe cần đọc biển số.',
            'Cô lập lỗi khi camera mất kết nối để không ảnh hưởng luồng khác; lưu tạm sự kiện khi mất mạng và đồng bộ về máy chủ không mất dữ liệu (đạt 159 bài test tự động).',
          ],
        },
        {
          id: 'aef',
          step: '02',
          label: 'AEF 2026 × WEF Check-in',
          heading: 'Hệ thống Đăng ký & Kiosk Check-in cho 2.714 Đại biểu',
          bullets: [
            'Phát triển phần mềm và trực kỹ thuật tại Thiskyhall Sala phục vụ 2.714 đại biểu từ 27 quốc gia qua 16 phiên họp của Diễn đàn Kinh tế Mùa thu 2026 (đồng tổ chức cùng WEF).',
            'Xây dựng luồng đăng ký kết nối máy in nhiệt Zebra (tem QR2 70×20 mm), tách bước lưu cơ sở dữ liệu khỏi lệnh in để khi kẹt giấy có thể in lại ngay mà không sinh hồ sơ trùng.',
            'Hoàn thiện giao diện Kiosk song ngữ Việt – Anh tự chuyển ngôn ngữ theo loại thẻ và hiển thị rõ trạng thái kiểm soát ra vào từng phòng họp.',
          ],
        },
        {
          id: 'hud',
          step: '03',
          label: 'Luồng hoạt động',
          heading: 'Minh họa trực quan các luồng xử lý',
          bullets: [
            'Xem nhanh cách khung hình camera, hàng đợi đồng bộ và quy trình check-in sự kiện vận hành khép kín.',
          ],
        },
      ],
      galleryTitle: 'Hình ảnh thực tế tại AEF 2026',
      aiboxGalleryTitle: 'AI Bridge ABP301 — Kiến trúc & Kết quả đo kiểm',
      aiboxPhotos: [
        {
          src: aiboxCover,
          alt: 'Sơ đồ kiến trúc 4 tầng xử lý camera AI trên thiết bị biên AI Bridge ABP301',
          caption: 'Kiến trúc 4 tầng trên Jetson Orin Nano 4GB: bộ đệm RTSP dùng chung & đồng bộ an toàn',
        },
        {
          src: aiboxBench,
          alt: 'Biểu đồ đo kiểm 3 đợt trên thiết bị AI Bridge ABP301 ở mức 20 camera',
          caption: 'Kết quả 3 đợt tối ưu: +162,1% tốc độ (38,76 FPS) và giảm 623 MB RAM khi chạy 20 luồng',
        },
      ],
      photos: [
        {
          src: aefHallImg,
          alt: 'Cụm Kiosk check-in vận hành tại sảnh chính Diễn đàn Kinh tế Mùa thu AEF 2026',
          caption: 'Cụm Kiosk check-in tại sảnh chính AEF 2026 (Thiskyhall Sala)',
        },
        {
          src: aefDemoImg,
          alt: 'Đội ngũ phát triển chạy thử nghiệm và trao đổi quy trình vận hành Kiosk trước sự kiện',
          caption: 'Chạy thử nghiệm và trao đổi quy trình check-in cùng ban tổ chức trước sự kiện',
        },
        {
          src: aefSetupImg,
          alt: 'Đội ngũ kỹ thuật lắp đặt và kiểm tra cụm thiết bị Kiosk tại hiện trường AEF 2026',
          caption: 'Lắp đặt thiết bị Kiosk và căn chỉnh máy quét QR tại địa điểm tổ chức',
        },
        {
          src: aefTeamImg,
          alt: 'Đội ngũ kỹ thuật CyberTech trong ngày khai mạc AEF 2026 hợp tác cùng WEF',
          caption: 'Đội ngũ trực kỹ thuật ngày khai mạc AEF 2026 (đồng tổ chức cùng WEF)',
        },
      ],
      camSim: {
        title: 'Minh họa luồng vận hành',
        demos: [
          {
            id: 'multitask',
            tabLabel: '1. Camera Edge AI',
            src: aiboxMultitaskGif,
            alt: 'Mô phỏng đọc biển số 1080p, nhận diện người qua nhiều camera và phát hiện lảng vãng trên ABP301',
            caption: 'Luồng xử lý đa tác vụ trên ABP301: đọc biển số 1080p, nối vết người qua camera và lưu cảnh báo vào hàng đợi.',
          },
          {
            id: 'sync',
            tabLabel: '2. Đồng bộ Box → Server',
            src: aiboxSyncGif,
            alt: 'Mô phỏng đẩy dữ liệu không mất gói từ thiết bị biên ABP301 về máy chủ quản trị',
            caption: 'Đồng bộ khi mạng chập chờn: tải ảnh lên lưu trữ trước khi xác nhận đẩy bản ghi về máy chủ và cảnh báo Web.',
          },
          {
            id: 'kiosk',
            tabLabel: '3. In thẻ Zebra & Kiosk',
            src: aefFlowGif,
            alt: 'Mô phỏng cấp thẻ nhiệt Zebra QR2 và check-in Kiosk song ngữ tại AEF 2026',
            caption: 'Quy trình AEF 2026: tách lưu hồ sơ khỏi lệnh in tem Zebra, Kiosk sảnh tự đổi Việt/Anh và kiểm tra thẻ vào phòng.',
          },
        ],
      },
    },
    projectsSection: {
      title: 'Dự án tiêu biểu',
      enterShowroom: 'Xem chế độ 3D',
      backToCatalog: 'Xem dạng lưới',
      searchPlaceholder: 'Tìm theo tên dự án, công nghệ hoặc lĩnh vực...',
      searchLabel: 'Tìm kiếm dự án',
      clearSearch: 'Xóa tìm kiếm',
      allFilter: 'Tất cả (6)',
      featuredFilter: 'Nổi bật (4)',
      featuredBadge: 'Nổi bật',
      resultsCount: 'Đang hiển thị {n} / {total} dự án',
      noResults: 'Không tìm thấy dự án phù hợp. Hãy thử xóa bộ lọc hoặc tìm từ khóa khác.',
      inspectBtn: 'Xem chi tiết',
      aiSummaryBtn: 'Tóm tắt nhanh',
      aiSummaryClose: 'Đóng tóm tắt',
      aiSummaryMetricsLabel: 'Chỉ số chính',
      aiSummaryFlowLabel: 'Luồng kiến trúc',
      liveDemoBtn: 'Live Demo',
      githubBtn: 'GitHub',
      domainFilterAria: 'Lọc dự án theo lĩnh vực',
      showroom: {
        title: 'Dự án nổi bật',
        hallsAria: 'Nhóm giải pháp',
        hallTemplate: '{i} / {n}',
        countTemplate: '{n} dự án trong nhóm này',
        hint: 'Cuộn chuột, nhấn thẻ, kéo hoặc dùng phím mũi tên để xem từng dự án',
        prev: 'Trước',
        next: 'Tiếp',
        close: 'Đóng',
        tabs: {
          overview: 'Kiến trúc & Hình ảnh',
          pipeline: 'Cách hoạt động',
          metrics: 'Kết quả chính',
        },
        visualLabel: 'Hình ảnh hệ thống',
        stackLabel: 'Công nghệ sử dụng',
      },
    },
    skills: {
      title: 'Kỹ năng kỹ thuật',
      groups: [
        {
          title: 'Ngôn ngữ & Backend',
          icon: 'server',
          items: [
            'Python',
            'TypeScript / JavaScript',
            'FastAPI',
            'Node.js',
            'PostgreSQL / PostGIS',
            'Redis',
            'RabbitMQ & MinIO',
            'React & Next.js',
          ],
        },
        {
          title: 'Ứng dụng LLM & Truy xuất dữ liệu',
          icon: 'brain',
          items: [
            'Multi-LLM Routing',
            'Tìm kiếm lai (Vector + BM25)',
            'GraphRAG',
            'Function Calling',
            'Kiểm soát đầu ra JSON',
            'Kiểm chứng số liệu theo luật',
          ],
        },
        {
          title: 'Thị giác Máy tính & Đa phương thức',
          icon: 'camera',
          items: [
            'PyTorch',
            'OpenCLIP',
            'YOLOX & ByteTrack',
            'OSNet Person Re-ID',
            'MediaPipe Face Mesh',
            'PhoWhisper ASR',
            'Xử lý tài liệu OCR',
          ],
        },
        {
          title: 'Edge AI & Hạ tầng Triển khai',
          icon: 'cpu',
          items: [
            'NVIDIA Jetson Orin',
            'ONNX Runtime (CUDA / Web)',
            'WebGPU & WebAssembly',
            'Xử lý nhiều luồng RTSP',
            'Đồng bộ offline SQLite',
            'Docker Compose',
            'Oracle Cloud (OCI)',
            'Playwright & Test tự động',
          ],
        },
      ],
    },
    education: {
      title: 'Học vấn & Giải thưởng',
      degree: 'Cử nhân Khoa học Máy tính (Chương trình Chất lượng cao)',
      faculty: 'Khoa Đào tạo Đặc biệt — Trường Đại học Mở TP. Hồ Chí Minh (HCMOU)',
      timeline: 'Khóa 2023 – Dự kiến 2027 · GPA: 3.41 / 4.00',
      linkedInBtn: 'Xem chứng chỉ trên LinkedIn',
      honors: [
        {
          featured: true,
          title: 'Sinh viên có thành tích học tập tiêu biểu (2026)',
          detail:
            'Xét trên 3 học kỳ (HK2, HK3 và HK1) năm 2026 — đạt điểm trung bình cao nhất mọi khóa ngành Khoa học Máy tính Chất lượng cao thuộc Khoa Đào tạo Đặc biệt (xét riêng theo từng khoa tại HCMOU).',
          icon: 'award',
        },
        {
          title: "Đội tuyển trường — Olympic AI Sinh viên Việt Nam (OlpAI'26)",
          detail:
            "Thành viên đội HCMOU_FlashAttention — 1 trong 2 đội tuyển đại diện Trường ĐH Mở TP.HCM tham dự Vòng loại Miền Nam OlpAI'26.",
          icon: 'brain',
        },
        {
          title: '6× Học bổng Khuyến khích học tập',
          detail: 'Đạt học bổng 6 học kỳ, trong đó có 5 học kỳ liên tiếp.',
          icon: 'sparkles',
        },
        {
          title: 'Giải Ba GPPM 2026 — Ứng dụng Nguồn mở',
          detail: 'Cuộc thi sinh viên (HCMOU & Citek) với dự án Smart LLM Optimizer.',
          icon: 'chart',
        },
        {
          title: 'Chứng chỉ tiếng Anh EF SET C1 (64/100)',
          detail: 'Sử dụng tiếng Anh đọc tài liệu nghiên cứu và làm việc kỹ thuật.',
          icon: 'globe',
        },
      ],
      milestonesHeading: 'Dấu ấn Học tập & Cuộc thi',
      milestones: [
        {
          src: milestoneAwardImg,
          bg: milestoneAwardBg,
          title: 'Lễ tuyên dương Sinh viên tiêu biểu 2026 — HCMOU',
          caption:
            'Nhận danh hiệu Sinh viên có thành tích học tập tiêu biểu năm 2026 (điểm trung bình 3 kỳ HK2–HK3–HK1 cao nhất mọi khóa ngành KHMT Chất lượng cao, Khoa Đào tạo Đặc biệt).',
          alt: 'Phan Cao Huy nhận danh hiệu Sinh viên có thành tích học tập tiêu biểu năm 2026 tại ĐH Mở TP.HCM',
        },
        {
          src: gppmAwardImg,
          bg: gppmAwardBg,
          title: 'Giải Ba GPPM 2026 — Bảng 3 Phát triển Ứng dụng Nguồn mở (HCMOU × Citek)',
          caption:
            'Đạt Giải Ba Bảng 3 Phát triển Ứng dụng Nguồn mở tại cuộc thi GPPM 2026 cùng dự án Smart LLM Optimizer.',
          alt: 'Nhóm nhận Giải Ba Bảng 3 Phát triển Ứng dụng Nguồn mở tại sân khấu GPPM 2026 (HCMOU × Citek)',
        },
        {
          src: olpaiStageImg,
          bg: olpaiStageBg,
          title: "Olympic Trí tuệ Nhân tạo Sinh viên Việt Nam (OlpAI'26)",
          caption:
            "Đội tuyển HCMOU_FlashAttention — 1 trong 2 đội đại diện ĐH Mở TP.HCM tham dự Vòng loại Miền Nam OlpAI'26.",
          alt: "Đội tuyển HCMOU_FlashAttention đại diện ĐH Mở TP.HCM tại vòng loại Miền Nam Olympic AI Sinh viên Việt Nam 2026",
          extraPhotos: [
            { src: olpaiStageImg, label: 'Ảnh đội tuyển trên sân khấu' },
            { src: olpaiBadgeImg, label: "Thẻ thí sinh OlpAI'26" },
          ],
        },
        {
          src: milestoneIndustryImg,
          bg: milestoneIndustryBg,
          title: 'Kiến tập doanh nghiệp — Ngân hàng số Vikki',
          caption: 'Tham quan thực tế tại Galaxy Innovation Hub cùng lớp Khoa học Máy tính HCMOU.',
          alt: 'Sinh viên Khoa học Máy tính HCMOU tham quan kiến tập tại Galaxy Innovation Hub - Ngân hàng số Vikki',
        },
      ],
    },
    contact: {
      title: 'Liên hệ',
      subtitle: 'Mình đang tìm kiếm cơ hội vị trí AI Engineer tại TP. Hồ Chí Minh. Rất vui được kết nối và trao đổi thêm.',
      copyEmail: 'Sao chép Email',
      copiedEmail: 'Đã sao chép!',
      emailMe: 'Gửi Email',
      downloadResume: 'Tải CV (PDF)',
      footerNote: '© 2026 Phan Cao Huy',
    },
  },
};

export const SOLUTION_HALLS = [
  {
    id: 'llm-agents',
    title: { en: 'LLM & Financial AI', vi: 'Ứng dụng LLM & AI Tài chính' },
    desc: {
      en: 'Cost-aware model routing, contract verification, and cloud deployment.',
      vi: 'Điều phối mô hình theo chi phí, rà soát hợp đồng và triển khai cloud.',
    },
  },
  {
    id: 'vision-multimodal',
    title: { en: 'Computer Vision & Multimodal', vi: 'Thị giác Máy tính & Đa phương thức' },
    desc: {
      en: 'Zero-shot anomaly detection and browser-based sign language accessibility.',
      vi: 'Phát hiện lỗi zero-shot và ứng dụng trợ năng chạy ngay trên trình duyệt.',
    },
  },
  {
    id: 'edge-geoai',
    title: { en: 'Edge AI & Spatial Systems', vi: 'Edge AI & Bản đồ Không gian' },
    desc: {
      en: '4GB Jetson video analytics and urban air-quality routing maps.',
      vi: 'Phân tích video trên Jetson 4GB và bản đồ gợi ý lộ trình sạch.',
    },
  },
];

export const PROJECTS_DATA = [
  {
    id: 'fincopilot',
    hallId: 'llm-agents',
    featured: true,
    cover: fincopilotCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: fincopilotCover, label: { en: 'Contract Review UI', vi: 'Giao diện Rà soát Hợp đồng' } },
      { src: fincopilotRadar, label: { en: 'Market & Alert Feed', vi: 'Bảng tin & Cảnh báo' } },
      { src: fincopilotArch, label: { en: 'System Architecture', vi: 'Kiến trúc Hệ thống' } },
    ],
    platforms: ['Web App', 'Multi-LLM', 'Oracle Cloud'],
    github: 'https://github.com/XLaiHuy/AI-DSF',
    demo: 'https://fincopilot-tht.me/',
    title: {
      en: 'FinCopilot AI (AI-DSF)',
      vi: 'FinCopilot AI (AI-DSF)',
    },
    tagline: {
      en: 'MoMo Tech Contest 2026 · Financial AI Assistant',
      vi: 'MoMo Tech Contest 2026 · Trợ lý Rà soát Tài chính',
    },
    summary: {
      en: 'Checks loan contracts and spots hidden fee traps on Oracle Cloud. Combines multiple LLMs with deterministic interest-rate math checks so AI never miscalculates numbers.',
      vi: 'Rà soát hợp đồng vay và cảnh báo bẫy phí ẩn trên Oracle Cloud. Kết hợp nhiều mô hình LLM với bộ kiểm tra công thức lãi suất thực tế để ngăn AI tính nhầm số liệu.',
    },
    highlights: {
      en: [
        { icon: 'zap', text: '3.0× faster document OCR (3.64s → 1.22s)' },
        { icon: 'shield', text: '1,098 automated API & safety test cases' },
        { icon: 'server', text: 'Docker deployment on Oracle Cloud (OCI)' },
      ],
      vi: [
        { icon: 'zap', text: 'Đọc ảnh & PDF nhanh gấp 3 lần (1,22 giây)' },
        { icon: 'shield', text: '1.098 kịch bản kiểm thử an toàn tự động' },
        { icon: 'server', text: 'Chạy Docker thực tế trên Oracle Cloud (OCI)' },
      ],
    },
    metrics: [
      { label: { en: 'Document OCR Speed', vi: 'Tốc độ đọc tài liệu' }, value: '3.0× (1.22s)' },
      { label: { en: 'Safety Test Runs', vi: 'Kịch bản kiểm thử' }, value: '1,098 Cases' },
      { label: { en: 'Storage Reduced', vi: 'Giảm dung lượng lưu trữ' }, value: '-47% JSONB' },
      { label: { en: 'Offline Fallback', vi: 'Phản hồi ngoại tuyến' }, value: '49.4ms' },
    ],
    pipeline: {
      en: [
        { title: 'Fast Document Parsing', desc: 'Splits large scans in parallel (3.0× faster) and reads 25-page PDF contracts or VietQR.' },
        { title: 'Smart Model Routing', desc: 'Sends simple questions to fast models and saves heavier models for complex contract clauses.' },
        { title: 'Hybrid Search', desc: 'Combines keyword matching and semantic search while keeping exact numbers intact.' },
        { title: 'Math Verification', desc: 'Recalculates real APR from cash flows and flags conflicting clauses before answering.' },
      ],
      vi: [
        { title: 'Đọc tài liệu song song', desc: 'Chia trang ảnh xử lý nhanh gấp 3 lần (1,22s), đọc hợp đồng PDF 25 trang và mã VietQR.' },
        { title: 'Điều phối mô hình', desc: 'Câu hỏi đơn giản chạy mô hình nhanh; điều khoản phức tạp mới chuyển lên mô hình lớn.' },
        { title: 'Tìm kiếm kết hợp', desc: 'Ghép tìm từ khóa và ngữ nghĩa để trích đúng điều khoản gốc trong hợp đồng.' },
        { title: 'Kiểm tra lại công thức', desc: 'Tự tính lại lãi suất thực tế theo dòng tiền để phát hiện phí ẩn trước khi trả lời.' },
      ],
    },
    tech: ['Python / Node.js', 'Multi-LLM Gateway', 'PostgreSQL 16', 'Redis 7', 'Docker Compose', 'Oracle Cloud (OCI)'],
  },
  {
    id: 'smartllm',
    hallId: 'llm-agents',
    featured: true,
    cover: smartllmCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: smartllmCover, label: { en: 'Optimizer Dashboard', vi: 'Giao diện Điều phối' } },
      { src: smartllmPareto, label: { en: 'Cost vs Quality Trade-off', vi: 'Biểu đồ Chi phí & Chất lượng' } },
      { src: smartllmAblation, label: { en: 'Ablation Results (-81% Cost)', vi: 'Kết quả So sánh (-81% Chi phí)' } },
      { src: gppmAwardImg, label: { en: 'GPPM 2026 3rd Prize Ceremony', vi: 'Nhận Giải Ba GPPM 2026' } },
    ],
    platforms: ['Web App', 'Open Source', 'LLM Router'],
    github: 'https://github.com/XLaiHuy/Smart-LLM-Optimizer',
    demo: null,
    title: {
      en: 'Smart LLM Optimizer',
      vi: 'Smart LLM Optimizer',
    },
    tagline: {
      en: '3rd Prize Open Source Contest · HCMOU & Citek',
      vi: 'Giải Ba Phần mềm Nguồn mở · HCMOU & Citek',
    },
    summary: {
      en: 'Routes incoming prompts between lightweight and frontier LLMs based on query complexity, cutting API spend significantly without losing answer quality.',
      vi: 'Hệ thống tự động điều phối câu hỏi giữa mô hình LLM nhỏ và lớn dựa theo độ khó, giúp giảm mạnh chi phí gọi API mà vẫn giữ độ chính xác cao.',
    },
    highlights: {
      en: [
        { icon: 'chart', text: '81.0% lower API cost & 64% faster median latency (150ms)' },
        { icon: 'brain', text: '98.4% pass rate on 500 Vietnamese QA benchmarks' },
        { icon: 'layers', text: '≥95% key-entity retention when compressing chat history' },
      ],
      vi: [
        { icon: 'chart', text: 'Giảm 81% chi phí API và 64% độ trễ phản hồi (còn 150ms)' },
        { icon: 'brain', text: 'Đạt 98,4% độ chính xác trên 500 câu hỏi tiếng Việt' },
        { icon: 'layers', text: 'Giữ lại ≥95% số liệu và tên riêng khi nén lịch sử chat' },
      ],
    },
    metrics: [
      { label: { en: 'API Cost Saved', vi: 'Tiết kiệm chi phí' }, value: '-81.0%' },
      { label: { en: 'Median Latency', vi: 'Độ trễ trung vị' }, value: '150ms (-64%)' },
      { label: { en: 'Benchmark Accuracy', vi: 'Độ chính xác (500 mẫu)' }, value: '98.4%' },
      { label: { en: 'Entity Retention', vi: 'Giữ lại thông tin chính' }, value: '≥95.0%' },
    ],
    pipeline: {
      en: [
        { title: 'Query Difficulty Scoring', desc: 'Estimates prompt complexity up front without calling an expensive judge LLM.' },
        { title: 'Confidence Calibration', desc: 'Maps raw model scores to real pass probabilities measured on past benchmarks.' },
        { title: 'Cost–Quality Tuning', desc: 'Lets teams choose how strongly to prioritize cost savings versus maximum accuracy.' },
        { title: 'Safe Context Compaction', desc: 'Shortens long chat logs while locking numbers and named entities.' },
      ],
      vi: [
        { title: 'Đo độ khó câu hỏi', desc: 'Phân loại câu dễ hay khó ngay từ đầu vào mà không tốn thêm lượt gọi LLM trung gian.' },
        { title: 'Hiệu chuẩn xác suất', desc: 'Quy đổi điểm tin cậy sang xác suất trả lời đạt chuẩn dựa trên dữ liệu kiểm thử.' },
        { title: 'Cân bằng Chi phí – Chất lượng', desc: 'Cho phép điều chỉnh mức ưu tiên giữa tiết kiệm tiền API và độ chính xác.' },
        { title: 'Nén ngữ cảnh an toàn', desc: 'Rút gọn hội thoại dài nhưng khóa chặt con số và tên riêng quan trọng.' },
      ],
    },
    tech: ['PyTorch', 'FastAPI', 'Next.js', 'Multi-LLM Routing', 'WebGL Charts'],
  },
  {
    id: 'acdclip',
    hallId: 'vision-multimodal',
    featured: true,
    cover: acdclipArch,
    coverFit: 'contain',
    coverBg: '#ffffff',
    coverPosition: '50% 50%',
    visuals: [
      { src: acdclipOverallGif, label: { en: 'Detection Walkthrough (GIF)', vi: 'Minh họa Hoạt động (GIF)' } },
      { src: acdclipArch, label: { en: 'Model Architecture', vi: 'Sơ đồ Kiến trúc' } },
      { src: acdclipCover, label: { en: 'Defect Heatmaps', vi: 'Bản đồ Vùng Lỗi' } },
    ],
    platforms: ['PyTorch', 'Research', 'Vision-Language'],
    github: 'https://github.com/XLaiHuy/ACD-CLIP-Plus',
    demo: null,
    title: {
      en: 'ACD-CLIP++',
      vi: 'ACD-CLIP++',
    },
    tagline: {
      en: 'Zero-Shot Industrial & Medical Defect Detection',
      vi: 'Phát hiện lỗi Công nghiệp & Y tế không cần ảnh mẫu',
    },
    summary: {
      en: 'Extends CLIP to pinpoint manufacturing defects and medical anomalies on unseen datasets without training examples, keeping visual and text features aligned.',
      vi: 'Cải tiến mô hình CLIP để khoanh vùng lỗi bề mặt sản phẩm và tổn thương nội soi y tế trên dữ liệu chưa từng gặp mà không cần gán nhãn trước.',
    },
    highlights: {
      en: [
        { icon: 'layers', text: '91.19% mean pixel AUROC across 6 unseen benchmarks' },
        { icon: 'zap', text: '+3.74 AP gain on CVC-ClinicDB medical polyp detection' },
        { icon: 'chart', text: '+3.90 AP gain on Kvasir unseen zero-shot benchmark' },
      ],
      vi: [
        { icon: 'layers', text: 'Đạt 91,19% pixel AUROC trung bình trên 6 bộ dữ liệu' },
        { icon: 'zap', text: 'Tăng +3,74 AP trên ảnh nội soi y tế CVC-ClinicDB' },
        { icon: 'chart', text: 'Tăng +3,90 AP trên tập kiểm thử Kvasir' },
      ],
    },
    metrics: [
      { label: { en: '6-Dataset Pixel AUROC', vi: 'Trung bình Pixel AUROC' }, value: '91.19%' },
      { label: { en: 'Mean Pixel AP', vi: 'Trung bình Pixel AP' }, value: '43.70%' },
      { label: { en: 'CVC-ClinicDB Gain', vi: 'Cải thiện CVC-ClinicDB' }, value: '+3.74 AP' },
      { label: { en: 'Transfer Constraint', vi: 'Ngưỡng giữ ổn định' }, value: 'ρ = 0.10' },
    ],
    pipeline: {
      en: [
        { title: 'Dual-Space Alignment', desc: 'Keeps image patches and text descriptions aligned across normal and defect states.' },
        { title: 'Safe Prompt Updates', desc: 'Caps gradient drift so training on factory parts still transfers cleanly to medical scans.' },
        { title: 'Multi-Scale Feature Map', desc: 'Combines multiple visual layers to localize tiny scratches or polyps accurately.' },
        { title: 'Cross-Domain Testing', desc: 'Evaluated zero-shot on MVTec AD, VisA, MPDD, CVC-ClinicDB, Kvasir, and ISIC.' },
      ],
      vi: [
        { title: 'Khớp không gian ảnh – chữ', desc: 'Đồng bộ đặc trưng vùng ảnh với mô tả trạng thái bình thường và bất thường.' },
        { title: 'Giới hạn độ lệch học', desc: 'Khống chế bước cập nhật để mô hình học trên ảnh công nghiệp vẫn dùng tốt cho ảnh y tế.' },
        { title: 'Kết hợp đa tỷ lệ', desc: 'Tổng hợp nhiều tầng đặc trưng giúp khoanh vùng chính xác các vết lỗi nhỏ.' },
        { title: 'Kiểm thử chéo 6 tập dữ liệu', desc: 'Đo trực tiếp trên MVTec AD, VisA, MPDD, CVC-ClinicDB, Kvasir và ISIC.' },
      ],
    },
    tech: ['PyTorch', 'OpenCLIP ViT', 'Zero-Shot Learning', 'CUDA'],
  },
  {
    id: 'signemo',
    hallId: 'vision-multimodal',
    featured: false,
    cover: signemoCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: signemoCover, label: { en: 'Main Interface', vi: 'Giao diện Chính' } },
      { src: signemoConversation, label: { en: 'Live Session View', vi: 'Phiên Hội thoại Trực tiếp' } },
    ],
    platforms: ['Web App', 'WebGPU', 'On-Device AI'],
    github: 'https://github.com/XLaiHuy/Sign-Emotion',
    demo: 'https://sign-emotion.vercel.app/',
    title: {
      en: 'SignEmo',
      vi: 'SignEmo',
    },
    tagline: {
      en: 'Browser-Only Vietnamese Speech, Emotion & Sign Language App',
      vi: 'Ứng dụng Trợ năng Ngôn ngữ Ký hiệu chạy ngay trên Trình duyệt',
    },
    summary: {
      en: 'Accessibility web app that transcribes Vietnamese speech, reads facial expressions, and plays matching Vietnamese Sign Language clips entirely inside the browser via WebGPU.',
      vi: 'Ứng dụng web trợ năng chạy ngoại tuyến hoàn toàn trên trình duyệt qua WebGPU: nhận dạng giọng nói tiếng Việt, đọc cảm xúc gương mặt và phát video Ngôn ngữ Ký hiệu Việt Nam.',
    },
    highlights: {
      en: [
        { icon: 'cpu', text: 'Runs locally in-browser via WebGPU — zero audio uploads' },
        { icon: 'brain', text: 'Vietnamese speech recognition with PhoWhisper & RNN-T' },
        { icon: 'camera', text: 'Facial emotion tracking + 100 sign-language clips' },
      ],
      vi: [
        { icon: 'cpu', text: 'Chạy 100% trên trình duyệt qua WebGPU, không gửi dữ liệu lên server' },
        { icon: 'brain', text: 'Nhận dạng giọng nói tiếng Việt bằng PhoWhisper & RNN-T' },
        { icon: 'camera', text: 'Đọc biểu cảm khuôn mặt và tra cứu kho 100 video ký hiệu VSL' },
      ],
    },
    metrics: [
      { label: { en: 'Data Privacy', vi: 'Quyền riêng tư' }, value: '100% Local' },
      { label: { en: 'Sign Video Library', vi: 'Kho video ký hiệu' }, value: '100 VSL Clips' },
      { label: { en: 'Vietnamese ASR', vi: 'Nhận dạng giọng nói' }, value: 'PhoWhisper / RNN-T' },
      { label: { en: 'Browser Runtime', vi: 'Công nghệ chạy' }, value: 'WebGPU + WASM' },
    ],
    pipeline: {
      en: [
        { title: 'Local Audio Capture', desc: 'Processes microphone audio directly on the user device without server calls.' },
        { title: 'Vietnamese Speech-to-Text', desc: 'Runs PhoWhisper-tiny and RNN-T models inside browser WebGPU/WASM.' },
        { title: 'Expression Recognition', desc: 'Tracks facial landmarks and emotion cues with MediaPipe and EfficientNet.' },
        { title: 'Offline Sign Replay', desc: 'Matches phrases to cached H.264 Vietnamese Sign Language clips.' },
      ],
      vi: [
        { title: 'Thu âm ngay trên máy', desc: 'Xử lý âm thanh trực tiếp tại trình duyệt, giữ riêng tư tuyệt đối.' },
        { title: 'Chuyển giọng nói thành chữ', desc: 'Chạy mô hình PhoWhisper-tiny và RNN-T ngay bằng WebGPU/WASM.' },
        { title: 'Nhận diện sắc thái mặt', desc: 'Theo dõi biểu cảm qua MediaPipe và EfficientNet.' },
        { title: 'Phát video ký hiệu', desc: 'Hiển thị video Ngôn ngữ Ký hiệu Việt Nam được lưu sẵn ngoại tuyến.' },
      ],
    },
    tech: ['WebGPU', 'ONNX Runtime Web', 'WebAssembly', 'PhoWhisper', 'MediaPipe', 'React'],
  },
  {
    id: 'aibox',
    hallId: 'edge-geoai',
    featured: true,
    cover: aiboxCover,
    coverFit: 'contain',
    coverBg: '#ffffff',
    coverPosition: '50% 50%',
    visuals: [
      { src: aiboxMultitaskGif, label: { en: 'Multi-Task Edge Demo (GIF)', vi: 'Minh họa Đa tác vụ (GIF)' } },
      { src: aiboxSyncGif, label: { en: 'Offline Server Sync (GIF)', vi: 'Luồng Đồng bộ Server (GIF)' } },
      { src: aiboxCover, label: { en: '4-Layer Architecture', vi: 'Kiến trúc 4 Tầng' } },
      { src: aiboxBench, label: { en: '3-Stage Jetson Benchmark', vi: 'Kết quả Đo 3 Đợt' } },
    ],
    platforms: ['Edge AI Box', 'Jetson Orin 4GB', 'Production'],
    github: null,
    demo: null,
    title: {
      en: 'Edge AI Camera & ABP301 (CyberTech)',
      vi: 'Hệ thống Edge AI Camera & Thiết bị ABP301 (CyberTech)',
    },
    tagline: {
      en: 'Jetson Orin Nano 4GB · Scaling 16 → 20 Cameras',
      vi: 'Jetson Orin Nano 4GB · Mở rộng 16 → 20 Camera',
    },
    summary: {
      en: 'Multi-camera video analytics on a 4GB / 10W Jetson edge box: single shared decoding buffer, CPU static-scene filtering, license plate OCR, person Re-ID, and offline-safe server sync.',
      vi: 'Hệ thống phân tích video nhiều camera trên hộp biên Jetson 4GB (10W): gộp giải mã dùng chung, lọc cảnh tĩnh trên CPU, đọc biển số 1080p, tìm người qua nhiều camera và đồng bộ không mất dữ liệu.',
    },
    highlights: {
      en: [
        { icon: 'cpu', text: '+162.1% throughput on 20 cameras (14.79 → 38.76 FPS)' },
        { icon: 'layers', text: '-623 MB process RAM (>1 GB free memory maintained)' },
        { icon: 'server', text: 'Offline-safe SQLite → MinIO → RabbitMQ sync (159 tests)' },
      ],
      vi: [
        { icon: 'cpu', text: 'Tăng +162,1% tốc độ xử lý ở 20 camera (38,76 FPS)' },
        { icon: 'layers', text: 'Giảm 623 MB RAM tiêu thụ (dư hơn 1 GB RAM trống)' },
        { icon: 'server', text: 'Đồng bộ không mất tin khi rớt mạng (159 bài test)' },
      ],
    },
    metrics: [
      { label: { en: '20-Camera Throughput', vi: 'Thông lượng 20 Camera' }, value: '38.76 FPS (+162.1%)' },
      { label: { en: 'Process RAM Saved', vi: 'RAM tiết kiệm' }, value: '-623 MB' },
      { label: { en: 'Per-Camera Cadence', vi: 'Nhịp quét mỗi camera' }, value: '1.94 FPS' },
      { label: { en: 'Sync Contract Tests', vi: 'Kiểm thử đồng bộ' }, value: '159 Tests' },
    ],
    pipeline: {
      en: [
        { title: 'Shared Substream Buffer', desc: 'Decodes each 512×288 stream once and filters empty frames on ARM CPU in under 0.2ms.' },
        { title: 'Fair GPU Scheduling', desc: 'Drops stale tasks past TTL and isolates camera disconnects so streams recover cleanly.' },
        { title: 'On-Demand 1080p ALPR & Re-ID', desc: 'Requests high-res snapshots only when plates appear and tracks people across cameras.' },
        { title: 'Zero-Loss Sync', desc: 'Buffers events in SQLite WAL, uploads images to MinIO, then confirms via RabbitMQ.' },
      ],
      vi: [
        { title: 'Giải mã chung & Lọc tĩnh', desc: 'Giải mã luồng phụ 512×288 một lần và bỏ qua khung hình đứng yên trên CPU.' },
        { title: 'Điều phối & Cô lập lỗi', desc: 'Hủy tác vụ quá hạn và giữ một camera rớt mạng không làm treo các luồng còn lại.' },
        { title: 'Đọc biển số 1080p & Re-ID', desc: 'Chỉ chụp nét 1080p khi có xe và đối chiếu người đi qua nhiều góc máy.' },
        { title: 'Đồng bộ ngoại tuyến an toàn', desc: 'Lưu tạm vào SQLite, tải ảnh lên MinIO rồi mới xác nhận ghi vào máy chủ trung tâm.' },
      ],
    },
    tech: ['NVIDIA Jetson Orin', 'ONNX Runtime CUDA', 'YOLOX & ByteTrack', 'OSNet Re-ID', 'SQLite WAL', 'RabbitMQ & MinIO'],
  },
  {
    id: 'airsense',
    hallId: 'edge-geoai',
    featured: false,
    cover: airsenseCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: airsenseCover, label: { en: 'Live Air Quality Map', vi: 'Bản đồ Chất lượng Không khí' } },
      { src: airsenseSecondary, label: { en: 'Clean Route Planner', vi: 'Gợi ý Lộ trình Sạch' } },
    ],
    platforms: ['Web GIS', 'GraphRAG', 'PostGIS'],
    github: 'https://github.com/XLaiHuy/AirSense-AI',
    demo: 'https://air-sense-ai-six.vercel.app/',
    title: {
      en: 'AirSense AI',
      vi: 'AirSense AI',
    },
    tagline: {
      en: 'Urban Air Quality Map & Clean-Route Planner',
      vi: 'Bản đồ Ô nhiễm Không khí & Gợi ý Lộ trình Sạch',
    },
    summary: {
      en: 'Web GIS map tracking PM2.5 across 6 Vietnamese cities. Models wind-driven dust dispersion, explains likely pollution sources with AI, and suggests cleaner travel routes.',
      vi: 'Bản đồ web theo dõi bụi mịn PM2.5 tại 6 thành phố Việt Nam: mô phỏng hướng gió thổi bụi, dùng AI giải thích nguồn gây ô nhiễm và gợi ý đường đi ít khói bụi hơn.',
    },
    highlights: {
      en: [
        { icon: 'globe', text: 'Smooth 60fps MapLibre GL vector map for 6 cities' },
        { icon: 'brain', text: 'GraphRAG links weather, traffic, and pollution sources' },
        { icon: 'zap', text: 'Route planner balancing travel time and PM2.5 exposure' },
      ],
      vi: [
        { icon: 'globe', text: 'Bản đồ vector 60fps mượt mà phủ 6 thành phố Việt Nam' },
        { icon: 'brain', text: 'AI liên kết hướng gió, giao thông để giải thích nguồn bụi' },
        { icon: 'zap', text: 'Tìm đường cân bằng giữa thời gian đi và mức hít bụi mịn' },
      ],
    },
    metrics: [
      { label: { en: 'City Coverage', vi: 'Độ phủ đô thị' }, value: '6 Cities' },
      { label: { en: 'Map Performance', vi: 'Tốc độ bản đồ' }, value: '60 FPS' },
      { label: { en: 'Dispersion Model', vi: 'Mô hình khuếch tán' }, value: 'Wind-Aware' },
      { label: { en: 'Clean Routing', vi: 'Tìm đường sạch' }, value: 'Multi-Objective A*' },
    ],
    pipeline: {
      en: [
        { title: 'Sensor & Wind Ingestion', desc: 'Collects air station readings and live wind vectors across 6 Vietnamese cities into PostGIS.' },
        { title: 'Wind-Aware Interpolation', desc: 'Estimates fine-grained PM2.5 spread following actual wind direction rather than flat averaging.' },
        { title: 'Causal Explanation', desc: 'Uses GraphRAG with Gemini Flash to explain why pollution spikes in a given district.' },
        { title: 'Clean-Air Routing', desc: 'Computes routes trading off trip duration against total inhaled particulate exposure.' },
      ],
      vi: [
        { title: 'Thu thập trạm đo & gió', desc: 'Tổng hợp dữ liệu quan trắc không khí và hướng gió tại 6 đô thị vào PostGIS.' },
        { title: 'Ước lượng lan truyền bụi', desc: 'Tính vùng ô nhiễm lan theo chiều gió thay vì chia đều xung quanh.' },
        { title: 'Giải thích nguyên nhân', desc: 'Kết hợp đồ thị giao thông – thời tiết giúp AI chỉ ra nguồn phát sinh bụi.' },
        { title: 'Gợi ý đường ít bụi', desc: 'So sánh đường đi nhanh nhất với đường đi giúp giảm tổng lượng PM2.5 hít phải.' },
      ],
    },
    tech: ['FastAPI', 'Next.js', 'MapLibre GL', 'PostgreSQL / PostGIS', 'Gemini Flash', 'Docker'],
  },
];
