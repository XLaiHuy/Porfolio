import fincopilotCover from '../assets/images/projects/fincopilot-cover.png';
import fincopilotRadar from '../assets/images/projects/fincopilot-radar.png';
import fincopilotArch from '../assets/images/projects/fincopilot-arch.png';
import smartllmCover from '../assets/images/projects/smartllm-cover.png';
import smartllmPareto from '../assets/images/projects/smartllm-pareto.png';
import smartllmAblation from '../assets/images/projects/smartllm-ablation.png';
import acdclipCover from '../assets/images/projects/acdclip-cover.png';
import acdclipArch from '../assets/images/projects/acdclip-arch.png';
import acdclipOverallGif from '../assets/images/projects/acdclip-overall.gif';
import signemoCover from '../assets/images/projects/signemo-cover.png';
import signemoConversation from '../assets/images/projects/signemo-conversation.png';
import aiboxCover from '../assets/images/projects/aibox-cover.png';
import aiboxBench from '../assets/images/projects/aibox-bench.png';
import airsenseCover from '../assets/images/projects/airsense-cover.png';
import airsenseSecondary from '../assets/images/projects/airsense-secondary.png';

import aefHallImg from '../assets/images/aef/aef-kiosks-hall.jpg';
import aefTeamImg from '../assets/images/aef/aef-team-wef.jpg';
import aefSetupImg from '../assets/images/aef/aef-kiosk-setup.jpg';

import milestoneAwardImg from '../assets/images/image-1.jpg';
import milestoneCampusImg from '../assets/images/image-2.jpg';
import milestoneIndustryImg from '../assets/images/image-3.jpg';

export const PROFILE_META = {
  name: 'Phan Cao Huy',
  email: 'phancaohuy2005@gmail.com',
  phone: '+84 378 860 997',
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
      about: 'Engineering',
      experience: 'Experience',
      projects: 'AI Systems',
      skills: 'Tech Stack',
      honors: 'Education & Honors',
      contact: 'Contact',
      resume: 'Resume PDF',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchTheme: 'Toggle light / dark theme',
      backToTop: 'Back to top',
    },
    hero: {
      status: 'AI Engineer • Multi-LLM, Multimodal & Edge AI Systems',
      titlePrimary: 'Phan Cao Huy',
      titleGradient: 'AI Engineer',
      lead:
        '2026 Top-GPA Computer Science honoree at HCMOU & AI Engineer Intern at CyberTech JSC. I build production multi-LLM orchestration routers, deterministic financial verification guardrails, vision-language models, and 4GB Jetson edge camera pipelines.',
      ctaProjects: 'Catalog Grid (6)',
      ctaShowroom: 'Explore 3D Showroom',
      ctaResume: 'Download CV',
      chips: [
        'Multi-LLM Routing & KV Cache',
        'FERS-v1 Numeric Guardrails',
        'Jetson 20-RTSP Optimization',
        'WebGPU & Vision-Language',
      ],
    },
    stats: [
      { value: '3.41', suffix: '/4.0', label: 'CS GPA • #1 in Major (2026)', icon: 'award' },
      { value: '6', suffix: '×', label: 'Merit Scholarships (5 Consecutive)', icon: 'sparkles' },
      { value: '20', suffix: ' RTSP', label: 'Concurrent Streams on 4GB Jetson', icon: 'cpu' },
      { value: '1098', suffix: '+', label: 'Automated API, FERS & QA Runs', icon: 'shield' },
    ],
    about: {
      title: 'How I Engineer AI Systems',
      subtitle:
        'From probabilistic latency/cost routing and adversarial financial verification in the cloud to strict RAM and DMA budgets at the embedded edge.',
      steps: [
        {
          num: '01',
          title: 'Probabilistic Routing & Calibration',
          desc: 'Route queries across frontier vision/reasoning models and compact tiers using calibrated attention routers and prefix KV caches.',
          stepLabel: 'Orchestration',
        },
        {
          num: '02',
          title: 'Hybrid Memory & Verifiable Guardrails',
          desc: 'Pair 256-dim vector + RRF hybrid recall with hard rule engines (FERS-v1) and numeric fidelity checks before users see a verdict.',
          stepLabel: 'Grounding',
        },
        {
          num: '03',
          title: 'Hardware-Budgeted Inference',
          desc: 'Squeeze 20 simultaneous RTSP decoders, YOLOX, ByteTrack, OSNet Re-ID, and ONNX CUDA inside 4GB Unified Memory via tmpfs and adaptive FPS.',
          stepLabel: 'Edge Systems',
        },
        {
          num: '04',
          title: 'Adversarial QA & Live Field Rollout',
          desc: 'Validate with 1,000+ automated API & adversarial suites and operate live Docker clusters on OCI or 2,000+ delegate kiosks on site.',
          stepLabel: 'Production',
        },
      ],
    },
    experience: {
      title: 'CyberTech JSC — AI Engineer Intern',
      period: 'Sep. 2026 – Present • Software & AI Engineering Division',
      summary:
        'Rotated across edge computer vision infrastructure and mission-critical event systems, taking architectures from lab profiling to production deployment.',
      tabs: [
        {
          id: 'aibox',
          label: 'Edge AI Box (Jetson 4GB)',
          heading: 'Scaling Multi-Camera Edge Inference from 16 to 20 RTSP Streams',
          bullets: [
            'Diagnosed UMA bandwidth collapse and OOM pressure at 20 concurrent cameras on NVIDIA Jetson Orin Nano 4GB RAM (10W mode).',
            'Implemented motion-based adaptive frame sampling (<0.2ms CPU downsampled diff), strict global throughput ceiling (<=45 inf/sec), and ONNX Runtime CUDA memory cap (<=768MB).',
            'Engineered 4-tier pipeline with TTL/generation-tagged task scheduling, tmpfs RAM disk snapshot staging (zero SD wear & OOM), and zero-loss SQLite WAL offline sync to RabbitMQ + MinIO.',
            'Lifted 20-camera total throughput by +162.1% (14.79 -> 38.76 AI FPS) and kept every camera starvation-free at 1.94 AI FPS/cam.',
          ],
        },
        {
          id: 'aef',
          label: 'AEF 2026 × WEF Check-in',
          heading: 'Autumn Economic Forum 2026 (Co-branded with WEF) Delegate Systems',
          bullets: [
            'Contributed full-stack engineering and on-site technical deployment at Thiskyhall Sala for 2,000+ international delegates and senior dignitaries.',
            'Built secure Web Registration Portal & high-throughput Kiosk Check-in flows with no-store QR routes, rapid offline/online resilience, and badge printing synchronization.',
            'Executed pre-event closed-loop rehearsals with organizing committees and maintained 3-stage rapid triage across floor reception kiosks during peak delegate arrivals.',
          ],
        },
        {
          id: 'hud',
          label: 'Live Edge Vision HUD',
          heading: 'Simulated Multi-Stream Telemetry Monitor (GOVI / AIBox)',
          bullets: [
            'Interactive recreation of real-time RTSP event inference across 4 cameras: license plate recognition (ALPR), perimeter intrusion, crowd density, and smoke alerts.',
            'Click any camera feed to inspect bound detections and simulated edge alert propagation over WebSocket/RabbitMQ.',
          ],
        },
      ],
      galleryTitle: 'Verified Field Deployment — AEF 2026 & Kiosks',
      galleryHint: 'Click any field photograph to inspect in full resolution.',
      photos: [
        {
          src: aefHallImg,
          alt: 'CyberTech check-in kiosk array operating inside the AEF 2026 main LED hall',
          caption: 'Live check-in kiosk array under the AEF 2026 main LED stage at Thiskyhall Sala',
        },
        {
          src: aefTeamImg,
          alt: 'Phan Cao Huy and CyberTech technical team at AEF 2026 co-branded with World Economic Forum',
          caption: 'On-site deployment team at Autumn Economic Forum 2026 (co-branded with WEF)',
        },
        {
          src: aefSetupImg,
          alt: 'Hardware installation and QR scanner calibration for AEF 2026 kiosks',
          caption: 'Kiosk hardware setup, QR scanner tuning, and end-to-end check-in verification',
        },
      ],
      camSim: {
        title: 'GOVI Edge AI Box — Live 4-Channel Simulator',
        badge: 'Interactive Edge Preview',
        live: 'LIVE',
        alertsTitle: 'Event Dispatcher Log',
        telemetry: 'Jetson Orin Nano 4GB • 20 RTSP • 38.76 AI FPS • ≤768MB VRAM',
        events: [
          { label: 'Plate 51K-123.45 Verified', tone: 'ok' },
          { label: 'Perimeter Zone Breach', tone: 'alert' },
          { label: 'Crowd Density Threshold', tone: 'alert' },
          { label: 'Smoke Anomaly Detected', tone: 'alert' },
          { label: 'Plate 59C-678.90 Cleared', tone: 'ok' },
          { label: 'Restricted Vehicle Stop', tone: 'alert' },
        ],
      },
    },
    projectsSection: {
      title: 'Production Systems & AI Research',
      subtitle:
        'Modeled after CyberTech’s dual-mode product showcase: scan the searchable engineering catalog below or step inside the interactive 3D Showroom corridor.',
      pills: [
        '6 Flagship Systems',
        '3 AI Domains',
        'Cloud OCI · Jetson Edge · WebGPU · PostGIS',
        'Zero-Fabrication Metrics',
      ],
      enterShowroom: 'Enter 3D Showroom',
      backToCatalog: 'Catalog Grid View',
      searchPlaceholder: 'Search by architecture, model, hardware, or metric...',
      searchLabel: 'Search AI projects',
      clearSearch: 'Clear search',
      allFilter: 'All (6)',
      featuredFilter: 'Featured (4)',
      featuredBadge: 'Featured',
      resultsCount: 'Showing {n} of {total} systems',
      noResults: 'No matching project found. Try clearing your filter or searching another keyword.',
      inspectBtn: 'Inspect System',
      liveDemoBtn: 'Live Demo',
      githubBtn: 'GitHub',
      showroom: {
        title: 'AI Systems — 3D Showroom',
        hallTemplate: 'Hall {i} / {n}',
        countTemplate: '{n} production & research systems',
        hint: 'Scroll mouse wheel, swipe, or use Arrow keys / Next to navigate down the 3D corridor',
        prev: 'Prev',
        next: 'Next',
        close: 'Close drawer',
        tabs: {
          overview: 'Architecture & Benchmarks',
          pipeline: '4-Step System Flow',
          metrics: 'Verified Numbers',
        },
        visualLabel: 'System Visuals',
        stackLabel: 'Production Tech Stack',
      },
    },
    skills: {
      title: 'Engineering Stack & Capabilities',
      subtitle:
        'Production tools spanning distributed Python/TypeScript backends, multi-LLM inference routing, vision-language tuning, and embedded CUDA runtimes.',
      pauseMarquee: 'Pause marquee',
      resumeMarquee: 'Resume marquee',
      groups: [
        {
          title: 'Cloud Backend & Data Infrastructure',
          icon: 'server',
          items: [
            'Python',
            'TypeScript / JS',
            'FastAPI & Node.js',
            'PostgreSQL 16 + PostGIS',
            'Redis 7',
            'RabbitMQ & MinIO',
            'Docker Compose',
            'Oracle Cloud (OCI)',
            'Caddy HTTPS / SSE',
          ],
        },
        {
          title: 'LLM Systems, Routing & Retrieval',
          icon: 'brain',
          items: [
            'Multi-LLM Gateway Routing',
            'Prefix KV Caching (1,024+)',
            'Hybrid Vector + BM25 (RRF)',
            'Spatio-Temporal GraphRAG',
            'Span-Protected Compression',
            'FERS-v1 Rule Guardrails',
            'Structured Function Calling',
          ],
        },
        {
          title: 'Computer Vision & Multimodal',
          icon: 'camera',
          items: [
            'PyTorch',
            'CLIP Prompt Adaptation',
            'YOLOX & ByteTrack',
            'OSNet Person Re-ID',
            'MediaPipe Face Mesh',
            'EfficientNet Affect',
            'PhoWhisper / RNN-T ASR',
            'Parallel VLM / OCR',
          ],
        },
        {
          title: 'Edge AI & Client-Side Runtimes',
          icon: 'cpu',
          items: [
            'NVIDIA Jetson Orin Nano',
            'ONNX Runtime (CUDA / Web)',
            'WebGPU & WebAssembly',
            'Multi-RTSP Decoding (20×)',
            'tmpfs RAM Staging',
            'SQLite WAL Offline Sync',
            'Adaptive Motion Sampling',
          ],
        },
        {
          title: 'Verification, Calibration & GeoAI',
          icon: 'chart',
          items: [
            'Platt & Isotonic Calibration',
            '3D Pareto Optimization',
            'Adversarial QA Testing',
            'Advection-Diffusion Kriging',
            'Multi-Objective A*',
            'Playwright & API Suites',
          ],
        },
      ],
    },
    education: {
      title: 'Education, Honors & Verified Proof',
      subtitle:
        'Consistent top-of-cohort academic performance combined with national open-source competition awards and production internships.',
      degree: 'B.Sc. in Computer Science',
      university: 'Ho Chi Minh City Open University (HCMOU)',
      timeline: '2023 – Expected Sep. 2027 • GPA: 3.41 / 4.00 (#1 CS, 2026 Cycle)',
      stageCaption: 'Awarded #1 Highest GPA in Computer Science at HCMOU (2026 evaluation cycle: Semesters 2, 3 & 1)',
      linkedInBtn: 'View Verified Certificates & Photos on LinkedIn',
      honors: [
        {
          title: 'Ranked 1st by GPA — CS (2026)',
          detail: 'Highest GPA in Computer Science at HCMOU for the 2026 evaluation cycle (Semesters 2, 3 & 1).',
          icon: 'award',
        },
        {
          title: '6× Academic Merit Scholarships',
          detail: 'Awarded across 6 semesters, including 5 consecutive top-tier scholarships.',
          icon: 'sparkles',
        },
        {
          title: '3rd Prize — Open Source Contest',
          detail: 'National student competition (HCMOU & Citek) for Smart LLM Optimizer.',
          icon: 'chart',
        },
        {
          title: 'EF SET C1 Advanced (64/100)',
          detail: 'Certified professional fluency for research papers, technical docs & global teams.',
          icon: 'globe',
        },
      ],
      milestonesHeading: 'Academic Journey & Enterprise Milestones',
      milestonesHint: 'Click any photograph to open the full-frame view.',
      milestones: [
        {
          src: milestoneAwardImg,
          badge: '01 • Award',
          title: 'Academic Excellence Recognition',
          caption:
            'Honored as #1 Highest GPA Student in Computer Science at HCMOU (2026 evaluation cycle: Semesters 2, 3 & 1).',
          alt: 'Phan Cao Huy receiving the Top-1 Computer Science GPA award on stage at Ho Chi Minh City Open University',
        },
        {
          src: milestoneCampusImg,
          badge: '02 • Campus',
          title: 'Campus Journey & Discipline',
          caption:
            'Undergraduate life, national defense discipline training, and teamwork at Ho Chi Minh City Open University.',
          alt: 'Phan Cao Huy walking in full frame during university defense training on green campus grounds',
        },
        {
          src: milestoneIndustryImg,
          badge: '03 • Industry',
          title: 'Enterprise Integration Program',
          caption:
            'Field exploration and digital banking technology exchange at Galaxy Innovation Hub (Vikki Bank) with HCMOU Computer Science cohort.',
          alt: 'HCMOU Computer Science students visiting Galaxy Innovation Hub (Vikki Bank) during Enterprise Integration Program',
        },
      ],
    },
    contact: {
      title: 'Let’s Build Production AI Together',
      subtitle:
        'Available for AI Engineer, LLM Systems, Applied Multimodal, and Edge AI roles in Ho Chi Minh City or hybrid/remote.',
      copyEmail: 'Copy Email',
      copiedEmail: 'Email copied!',
      emailMe: 'Send Email',
      callMe: 'Call / Zalo',
      downloadResume: 'Download Latest CV (PDF)',
      footerNote: '© 2026 Phan Cao Huy. Engineered with React 19, Vite, and CyberTech-inspired 3D mechanics.',
    },
  },
  vi: {
    nav: {
      about: 'Kỹ thuật',
      experience: 'Kinh nghiệm',
      projects: 'Hệ thống AI',
      skills: 'Công nghệ',
      honors: 'Học vấn & Giải thưởng',
      contact: 'Liên hệ',
      resume: 'Tải CV PDF',
      openMenu: 'Mở menu điều hướng',
      closeMenu: 'Đóng menu điều hướng',
      switchTheme: 'Đổi giao diện Sáng / Tối',
      backToTop: 'Lên đầu trang',
    },
    hero: {
      status: 'AI Engineer • Multi-LLM, Đa phương thức & Edge AI',
      titlePrimary: 'Phan Cao Huy',
      titleGradient: 'AI Engineer',
      lead:
        'Sinh viên có GPA cao nhất ngành Khoa học Máy tính năm 2026 tại HCMOU & Thực tập sinh Kỹ sư AI tại CyberTech JSC. Chuyên thiết kế bộ định tuyến Multi-LLM, luật kiểm định chống ảo giác tài chính, mô hình Thị giác–Ngôn ngữ và pipeline Camera AI trên Jetson 4GB.',
      ctaProjects: 'Xem dạng danh sách (6)',
      ctaShowroom: 'Khám phá Showroom 3D',
      ctaResume: 'Tải CV mới nhất',
      chips: [
        'Định tuyến Multi-LLM & KV Cache',
        'Kiểm định FERS-v1',
        'Tối ưu 20 luồng RTSP Jetson',
        'WebGPU & Vision-Language',
      ],
    },
    stats: [
      { value: '3.41', suffix: '/4.0', label: 'GPA KHMT • Hạng 1 ngành (2026)', icon: 'award' },
      { value: '6', suffix: ' kỳ', label: 'Học bổng Khuyến khích (5 kỳ liên tiếp)', icon: 'sparkles' },
      { value: '20', suffix: ' RTSP', label: 'Luồng đồng thời trên Jetson 4GB RAM', icon: 'cpu' },
      { value: '1098', suffix: '+', label: 'Bài test API, FERS & đối kháng tự động', icon: 'shield' },
    ],
    about: {
      title: 'Cách tôi kiến trúc một hệ thống AI',
      subtitle:
        'Đi từ bài toán tối ưu chi phí/độ trễ xác suất và kiểm chứng số liệu trên Cloud xuống tận ranh giới phần cứng nhúng 4GB RAM.',
      steps: [
        {
          num: '01',
          title: 'Định tuyến & Hiệu chuẩn xác suất',
          desc: 'Điều phối truy vấn giữa mô hình thị giác/suy luận lớn và tầng nhẹ bằng router Attention hiệu chuẩn xác suất cùng Prefix KV Cache.',
          stepLabel: 'Điều phối LLM',
        },
        {
          num: '02',
          title: 'Bộ nhớ lai & Hàng rào kiểm định',
          desc: 'Kết hợp vector 256 chiều + RRF hybrid recall với 17 luật cứng (FERS-v1) và đối chiếu số học trước khi trả kết luận cho người dùng.',
          stepLabel: 'Chống ảo giác',
        },
        {
          num: '03',
          title: 'Tối ưu giới hạn phần cứng Edge',
          desc: 'Đưa 20 luồng RTSP, YOLOX, ByteTrack, OSNet Re-ID và ONNX CUDA chạy ổn định trong 4GB Unified Memory nhờ tmpfs và Adaptive FPS.',
          stepLabel: 'Hệ thống Edge',
        },
        {
          num: '04',
          title: 'Kiểm thử đối kháng & Vận hành thật',
          desc: 'Chứng minh bằng hơn 1.000 test tự động và trực tiếp triển khai cụm Docker trên OCI cũng như hệ thống Kiosk cho hơn 2.000 đại biểu.',
          stepLabel: 'Thực chiến',
        },
      ],
    },
    experience: {
      title: 'CyberTech JSC — AI Engineer Intern',
      period: '09/2026 – Hiện tại • Khối Phát triển Phần mềm & AI',
      summary:
        'Tham gia luân chuyển giữa hạ tầng Thị giác Máy tính tại biên (Edge AI) và hệ thống sự kiện quy mô lớn, đưa kiến trúc từ đo đạc lab ra triển khai thực địa.',
      tabs: [
        {
          id: 'aibox',
          label: 'Edge AI Box (Jetson 4GB)',
          heading: 'Nâng cấp giải mã & suy luận từ 16 lên 20 luồng RTSP đồng thời',
          bullets: [
            'Phân tích điểm nghẽn băng thông UMA và sập bộ nhớ (OOM) ở mốc 20 camera trên NVIDIA Jetson Orin Nano 4GB RAM (chế độ 10W).',
            'Cài đặt bộ lọc tĩnh theo chuyển động (<0.2ms CPU), trần điều phối <=45 inf/sec và giới hạn VRAM ONNX Runtime CUDA <=768MB.',
            'Thiết kế pipeline 4 tầng kèm lập lịch gắn nhãn TTL/thế hệ, staging ảnh tạm trên RAM disk tmpfs và hàng đợi SQLite WAL đồng bộ về RabbitMQ + MinIO.',
            'Tăng tổng thông lượng AI ở mốc 20 camera thêm +162,1% (14.79 -> 38.76 AI FPS), duy trì đều 1.94 AI FPS/camera.',
          ],
        },
        {
          id: 'aef',
          label: 'AEF 2026 × WEF Check-in',
          heading: 'Diễn đàn Kinh tế Mùa thu 2026 (Đồng tổ chức cùng WEF)',
          bullets: [
            'Tham gia lập trình & trực tiếp triển khai hiện trường tại Thiskyhall Sala phục vụ hơn 2.000 đại biểu quốc tế và lãnh đạo cấp cao.',
            'Phát triển cổng Web Đăng ký và cụm Kiosk quét QR check-in tốc độ cao, cấu hình no-store bảo mật dữ liệu cá nhân và đồng bộ in thẻ tức thời.',
            'Tham gia diễn tập khép kín cùng Ban tổ chức và xử lý kỹ thuật 3 chặng suốt 3 ngày sự kiện giờ cao điểm.',
          ],
        },
        {
          id: 'hud',
          label: 'Mô phỏng Edge Camera HUD',
          heading: 'Bảng điều khiển Telemetry Đa luồng (GOVI / AIBox)',
          bullets: [
            'Mô phỏng giao diện phát hiện sự kiện RTSP 4 kênh thời gian thực: nhận diện biển số (ALPR), xâm nhập vùng cấm, tụ tập đông người và cảnh báo khói.',
            'Bấm vào từng ô camera để khóa theo dõi bounding box và luồng sự kiện đẩy về trung tâm.',
          ],
        },
      ],
      galleryTitle: 'Hình ảnh triển khai thực tế — AEF 2026 & Cụm Kiosk',
      galleryHint: 'Bấm vào từng ảnh để xem phóng to độ phân giải đầy đủ.',
      photos: [
        {
          src: aefHallImg,
          alt: 'Dàn Kiosk check-in của CyberTech vận hành tại sảnh LED chính AEF 2026',
          caption: 'Khu vực sảnh đón tiếp và dãy kiosk check-in trực tiếp tại AEF 2026 (Thiskyhall Sala)',
        },
        {
          src: aefTeamImg,
          alt: 'Phan Cao Huy cùng đội ngũ kỹ thuật CyberTech tại Diễn đàn AEF 2026 hợp tác WEF',
          caption: 'Đội ngũ kỹ thuật triển khai tại Diễn đàn Kinh tế Mùa thu 2026 (WEF co-branded)',
        },
        {
          src: aefSetupImg,
          alt: 'Lắp đặt phần cứng và hiệu chuẩn đầu quét QR cho cụm Kiosk AEF 2026',
          caption: 'Lắp đặt phần cứng, căn chỉnh đầu đọc QR và kiểm thử khép kín trước giờ khai mạc',
        },
      ],
      camSim: {
        title: 'GOVI Edge AI Box — Mô phỏng 4 kênh RTSP',
        badge: 'Interactive Preview',
        live: 'LIVE',
        alertsTitle: 'Nhật ký sự kiện',
        telemetry: 'Jetson Orin Nano 4GB • 20 RTSP • 38.76 AI FPS • ≤768MB VRAM',
        events: [
          { label: 'Biển số 51K-123.45 Hợp lệ', tone: 'ok' },
          { label: 'Xâm nhập vùng hạn chế', tone: 'alert' },
          { label: 'Mật độ đám đông vượt ngưỡng', tone: 'alert' },
          { label: 'Phát hiện khói bất thường', tone: 'alert' },
          { label: 'Biển số 59C-678.90 Thông qua', tone: 'ok' },
          { label: 'Phương tiện dừng sai vị trí', tone: 'alert' },
        ],
      },
    },
    projectsSection: {
      title: 'Sản phẩm AI & Nghiên cứu Thực chiến',
      subtitle:
        'Tham khảo trực tiếp cấu trúc trang /san-pham của CyberTech: duyệt danh mục lưới có lọc tìm kiếm tức thì hoặc bước vào Showroom 3D tương tác.',
      pills: [
        '6 Hệ thống Chủ lực',
        '3 Nhóm Giải pháp AI',
        'Oracle Cloud · Jetson Edge · WebGPU · PostGIS',
        'Số liệu Kiểm chứng Thật',
      ],
      enterShowroom: 'Vào Showroom 3D',
      backToCatalog: 'Xem dạng danh sách',
      searchPlaceholder: 'Tìm theo tên dự án, model, phần cứng hoặc chỉ số...',
      searchLabel: 'Tìm kiếm dự án AI',
      clearSearch: 'Xóa từ khóa',
      allFilter: 'Tất cả (6)',
      featuredFilter: 'Nổi bật (4)',
      featuredBadge: 'Nổi bật',
      resultsCount: 'Đang hiển thị {n} / {total} hệ thống',
      noResults: 'Không tìm thấy hệ thống phù hợp. Hãy thử xóa bộ lọc hoặc nhập từ khóa khác.',
      inspectBtn: 'Chi tiết kiến trúc',
      liveDemoBtn: 'Live Demo',
      githubBtn: 'GitHub',
      showroom: {
        title: 'Hệ thống AI — Showroom 3D',
        hallTemplate: 'Phân khu {i} / {n}',
        countTemplate: '{n} hệ thống triển khai & nghiên cứu',
        hint: 'Cuộn chuột, vuốt hoặc dùng phím Mũi tên / Tiếp để tiến dọc hành lang 3D',
        prev: 'Trước',
        next: 'Tiếp',
        close: 'Đóng ngăn kéo',
        tabs: {
          overview: 'Kiến trúc & Hình ảnh',
          pipeline: 'Luồng xử lý 4 bước',
          metrics: 'Số liệu kiểm chứng',
        },
        visualLabel: 'Minh họa hệ thống',
        stackLabel: 'Công nghệ sử dụng',
      },
    },
    skills: {
      title: 'Năng lực Kỹ thuật & Công nghệ Cốt lõi',
      subtitle:
        'Tập trung hoàn toàn vào kỹ thuật hệ thống AI thực chiến: hạ tầng Cloud/Edge, tối ưu LLM, thị giác máy tính và kiểm thử tự động.',
      pauseMarquee: 'Tạm dừng dải công nghệ',
      resumeMarquee: 'Tiếp tục chạy dải công nghệ',
      groups: [
        {
          title: 'Hạ tầng Cloud & Backend Dữ liệu',
          icon: 'server',
          items: [
            'Python',
            'TypeScript / JS',
            'FastAPI & Node.js',
            'PostgreSQL 16 + PostGIS',
            'Redis 7',
            'RabbitMQ & MinIO',
            'Docker Compose',
            'Oracle Cloud (OCI)',
            'Caddy HTTPS / SSE',
          ],
        },
        {
          title: 'Hệ thống LLM, Định tuyến & Truy xuất',
          icon: 'brain',
          items: [
            'Multi-LLM Gateway Routing',
            'Prefix KV Caching (1,024+)',
            'Hybrid Vector + BM25 (RRF)',
            'Spatio-Temporal GraphRAG',
            'Nén ngữ cảnh bảo toàn Span',
            'Luật kiểm định FERS-v1',
            'Function Calling & JSON Schema',
          ],
        },
        {
          title: 'Thị giác Máy tính & Đa phương thức',
          icon: 'camera',
          items: [
            'PyTorch',
            'CLIP Prompt Adaptation',
            'YOLOX & ByteTrack',
            'OSNet Person Re-ID',
            'MediaPipe Face Mesh',
            'EfficientNet Affect',
            'PhoWhisper / RNN-T ASR',
            'OCR & VLM song song',
          ],
        },
        {
          title: 'Edge AI & Runtime Trên Thiết Bị',
          icon: 'cpu',
          items: [
            'NVIDIA Jetson Orin Nano',
            'ONNX Runtime (CUDA / Web)',
            'WebGPU & WebAssembly',
            'Giải mã 20 luồng RTSP',
            'Staging RAM tmpfs',
            'Đồng bộ offline SQLite WAL',
            'Lọc khung hình theo chuyển động',
          ],
        },
        {
          title: 'Hiệu chuẩn, Kiểm chứng & GeoAI',
          icon: 'chart',
          items: [
            'Hiệu chuẩn Platt & Isotonic',
            'Tối ưu Pareto 3D',
            'Kiểm thử đối kháng QA',
            'Nội suy Advection-Diffusion Kriging',
            'Tìm đường Multi-Objective A*',
            'Bộ test tự động Playwright & API',
          ],
        },
      ],
    },
    education: {
      title: 'Học vấn, Học bổng & Chứng thực',
      subtitle:
        'Thành tích học tập dẫn đầu chuyên ngành kết hợp giải thưởng phần mềm nguồn mở và kinh nghiệm triển khai thực tế.',
      degree: 'Cử nhân Khoa học Máy tính',
      university: 'Đại học Mở TP. Hồ Chí Minh (HCMOU)',
      timeline: '2023 – Dự kiến 09/2027 • GPA: 3.41 / 4.00 (Hạng 1 ngành năm 2026)',
      stageCaption: 'Nhận danh hiệu Sinh viên có Điểm trung bình cao nhất ngành Khoa học Máy tính tại HCMOU năm 2026 (cụm HK2, HK3 & HK1)',
      linkedInBtn: 'Xem toàn bộ Chứng chỉ & Hình ảnh trên LinkedIn',
      honors: [
        {
          title: 'Hạng 1 GPA KHMT (Năm 2026)',
          detail: 'Sinh viên có điểm trung bình cao nhất ngành Khoa học Máy tính năm 2026 (xét theo cụm HK2, HK3 & HK1 tại HCMOU).',
          icon: 'award',
        },
        {
          title: '6× Học bổng Khuyến khích',
          detail: 'Đạt học bổng 6 học kỳ, trong đó có chuỗi 5 học kỳ liên tiếp.',
          icon: 'sparkles',
        },
        {
          title: 'Giải Ba Phần mềm Nguồn mở',
          detail: 'Cuộc thi cấp trường (HCMOU & Citek) với hệ thống Smart LLM Optimizer.',
          icon: 'chart',
        },
        {
          title: 'EF SET C1 Advanced (64/100)',
          detail: 'Chứng chỉ tiếng Anh C1 phục vụ đọc tài liệu nghiên cứu và làm việc kỹ thuật.',
          icon: 'globe',
        },
      ],
      milestonesHeading: 'Dấu ấn Học tập, Rèn luyện & Kiến tập Doanh nghiệp',
      milestonesHint: 'Bấm vào từng ảnh để xem trọn khung kích thước đầy đủ.',
      milestones: [
        {
          src: milestoneAwardImg,
          badge: '01 • Giải thưởng',
          title: 'Lễ Tuyên Dương Thành Tích Cao — HCMOU',
          caption:
            'Nhận danh hiệu Sinh viên có Điểm trung bình cao nhất ngành Khoa học Máy tính năm 2026 (cụm HK2, HK3 & HK1).',
          alt: 'Phan Cao Huy nhận giải thưởng Sinh viên có GPA cao nhất ngành Khoa học Máy tính tại Đại học Mở TP.HCM',
        },
        {
          src: milestoneCampusImg,
          badge: '02 • Rèn luyện',
          title: 'Hành trình Rèn luyện & Đời sống Sinh viên',
          caption:
            'Kỷ luật học kỳ quân sự và đời sống rèn luyện đại học tại Trường Đại học Mở TP. Hồ Chí Minh.',
          alt: 'Phan Cao Huy trong kỳ học giáo dục quốc phòng và rèn luyện sinh viên tại HCMOU',
        },
        {
          src: milestoneIndustryImg,
          badge: '03 • Kiến tập',
          title: 'Chương trình Kiến tập Doanh nghiệp',
          caption:
            'Tham quan thực tế và giao lưu công nghệ ngân hàng số tại Galaxy Innovation Hub (Ngân hàng số Vikki) cùng đoàn sinh viên HCMOU.',
          alt: 'Đoàn sinh viên Khoa học Máy tính HCMOU tham quan kiến tập tại Galaxy Innovation Hub - Ngân hàng số Vikki',
        },
      ],
    },
    contact: {
      title: 'Kết nối cho Vị trí Kỹ sư AI Tiếp theo',
      subtitle:
        'Sẵn sàng gia nhập các đội ngũ AI Engineer, LLM Systems, Đa phương thức và Edge AI tại TP. Hồ Chí Minh hoặc làm việc linh hoạt.',
      copyEmail: 'Sao chép Email',
      copiedEmail: 'Đã sao chép!',
      emailMe: 'Gửi Email',
      callMe: 'Gọi điện / Zalo',
      downloadResume: 'Tải CV mới nhất (PDF)',
      footerNote: '© 2026 Phan Cao Huy. Xây dựng bằng React 19, Vite và kiến trúc chuyển động tham khảo từ CyberTech.',
    },
  },
};

export const SOLUTION_HALLS = [
  {
    id: 'llm-agents',
    title: { en: 'LLM Systems & Financial AI', vi: 'Hệ thống LLM & AI Tài chính' },
    desc: {
      en: 'Probabilistic multi-model routing, prefix KV caching, deterministic financial guardrails, and Oracle Cloud production stacks.',
      vi: 'Định tuyến đa mô hình xác suất, Prefix KV cache, luật kiểm định tài chính chống ảo giác và triển khai Docker trên Oracle Cloud.',
    },
  },
  {
    id: 'vision-multimodal',
    title: { en: 'Computer Vision & On-Device Multimodal', vi: 'Thị giác Máy tính & Đa phương thức' },
    desc: {
      en: 'Zero-shot Vision-Language industrial/medical anomaly detection and 100% browser-resident accessibility PWAs.',
      vi: 'Nghiên cứu Vision-Language phát hiện bất thường zero-shot và ứng dụng WebGPU trợ năng chạy hoàn toàn ngoại tuyến.',
    },
  },
  {
    id: 'edge-geoai',
    title: { en: 'Edge AI Hardware & Spatio-Temporal GeoAI', vi: 'Edge AI Phần cứng & GeoAI Không-Thời gian' },
    desc: {
      en: '4GB Jetson Orin multi-stream video intelligence and physics-informed GraphRAG + Web GIS urban forecasting.',
      vi: 'Tối ưu giải mã đa luồng trên Jetson Orin 4GB và nền tảng bản đồ Web GIS kết hợp Spatio-Temporal GraphRAG.',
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
      { src: fincopilotCover, label: { en: 'Forensic Contract UI', vi: 'Giao diện Giám định' } },
      { src: fincopilotRadar, label: { en: 'Market & Alert Feed', vi: 'Bảng tin & Cảnh báo' } },
      { src: fincopilotArch, label: { en: 'OCI Multi-LLM Architecture', vi: 'Kiến trúc Multi-LLM OCI' } },
    ],
    platforms: ['Web App', 'Multi-LLM', 'Cloud OCI'],
    github: 'https://github.com/XLaiHuy/AI-DSF',
    demo: 'https://fincopilot-tht.me/',
    title: {
      en: 'FinCopilot AI (AI-DSF)',
      vi: 'FinCopilot AI (AI-DSF)',
    },
    tagline: {
      en: 'MoMo Tech Contest 2026 • Core AI & Platform (~60% Scope)',
      vi: 'MoMo Tech Contest 2026 • Kiến trúc AI Lõi & Hạ tầng (~60%)',
    },
    summary: {
      en: 'Production multi-LLM financial safety & contract forensics platform running on Oracle Cloud (OCI). Unifies GPT-6 Luna vision/reasoning + GPT-4.1 mini + Gemini/Claude fallbacks with 1,024+ token KV prefix caching, Jev-1.13 routing, and 17 deterministic FERS-v1 fraud rules.',
      vi: 'Nền tảng kiểm định hợp đồng & an toàn tài chính vận hành thật trên Oracle Cloud (OCI). Kết hợp GPT-6 Luna + GPT-4.1 mini + Gemini/Claude dự phòng với KV prefix cache 1,024+ token, router Jev-1.13 và 17 luật kiểm định FERS-v1.',
    },
    highlights: {
      en: [
        { icon: 'zap', text: '3.0× faster parallel Sharp VLM/OCR (3.64s → 1.22s)' },
        { icon: 'shield', text: '1,017 API/FERS tests + 81 adversarial runs (0 false-SAFE)' },
        { icon: 'server', text: 'Oracle Cloud OCI (2 OCPU/16GB), -47% JSONB, 49.4ms local' },
      ],
      vi: [
        { icon: 'zap', text: 'OCR/VLM Sharp song song nhanh 3.0× (3.64s → 1.22s)' },
        { icon: 'shield', text: '1,017 test API/FERS + 81 kịch bản đối kháng (0 lỗi false-SAFE)' },
        { icon: 'server', text: 'Chạy trên Oracle Cloud OCI (2 OCPU/16GB), giảm 47% JSONB' },
      ],
    },
    metrics: [
      { label: { en: 'VLM/OCR Speedup', vi: 'Tăng tốc OCR/VLM' }, value: '3.0× (1.22s)' },
      { label: { en: 'Automated QA Runs', vi: 'Bài test & Đối kháng' }, value: '1,098 (0 False-SAFE)' },
      { label: { en: 'JSONB Footprint', vi: 'Dung lượng JSONB' }, value: '-47% Storage' },
      { label: { en: 'Offline Edge Latency', vi: 'Độ trễ chế độ Offline' }, value: '49.4ms' },
    ],
    pipeline: {
      en: [
        { title: 'Parallel Ingestion', desc: 'Sharp tile splitting (3.0× speedup), 25-page PDF Contract X-Ray, and VietQR parser.' },
        { title: 'Multi-LLM Gateway', desc: 'Jev-1.13 3-tier complexity router across GPT-6 Luna, GPT-4.1 mini, Gemini & Claude with 1,024+ KV prefix caching.' },
        { title: 'Hybrid Memory + RRF', desc: '256-dim semantic vectors + BM25 fused via Reciprocal Rank Fusion (k=60) with span-protected compaction.' },
        { title: 'FERS-v1 & OCI Deploy', desc: '17 hard fraud rules, NATO A1–D4 evidence grading, D4 abstention, shipped via 4-service Docker Compose + Caddy.' },
      ],
      vi: [
        { title: 'Tiền xử lý song song', desc: 'Chia trang Sharp nhanh 3.0× (3.64s→1.22s), quét Contract X-Ray PDF 25 trang và đọc VietQR.' },
        { title: 'Gateway Đa mô hình', desc: 'Bộ định tuyến 3 tầng Jev-1.13 giữa GPT-6 Luna, GPT-4.1 mini, Gemini & Claude kèm KV prefix cache 1,024+ token.' },
        { title: 'Bộ nhớ lai RRF (k=60)', desc: 'Kết hợp vector 256 chiều và BM25 cùng cơ chế nén ngữ cảnh bảo toàn span số liệu.' },
        { title: 'Kiểm định FERS-v1 & OCI', desc: '17 luật cứng tài chính, phân hạng NATO A1–D4, ngắt D4 abstention, đóng gói Docker 4 container trên OCI.' },
      ],
    },
    tech: ['GPT-6 Luna', 'GPT-4.1 mini', 'Jev-1.13 Router', 'PostgreSQL 16', 'Redis 7', 'Docker Compose', 'Oracle Cloud (OCI)', 'Caddy SSE'],
  },
  {
    id: 'smartllm',
    hallId: 'llm-agents',
    featured: true,
    cover: smartllmCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: smartllmCover, label: { en: 'Router Training Lab UI', vi: 'Giao diện Optimizer Lab' } },
      { src: smartllmPareto, label: { en: '3D Pareto Trade-off Plot', vi: 'Đồ thị Biên Pareto 3D' } },
      { src: smartllmAblation, label: { en: '8-Config Ablation (-81% Cost)', vi: 'Đối chứng Ablation (-81%)' } },
    ],
    platforms: ['Web App', 'Open Source', 'Multi-LLM Router'],
    github: 'https://github.com/XLaiHuy/Smart-LLM-Optimizer',
    demo: null,
    title: {
      en: 'Smart LLM Optimizer',
      vi: 'Smart LLM Optimizer',
    },
    tagline: {
      en: '3rd Prize Open Source Contest (HCMOU & Citek)',
      vi: 'Giải Ba Phần mềm Nguồn mở (HCMOU & Citek)',
    },
    summary: {
      en: 'Open-source LLM cost & latency optimization platform powered by a 6-Query Attention complexity router with Platt/Isotonic probability calibration, adaptive prompt compaction, hierarchical memory, and an interactive 3D Pareto Frontier WebGL explorer.',
      vi: 'Nền tảng mã nguồn mở tối ưu chi phí và độ trễ LLM với bộ định tuyến 6-Query Attention hiệu chuẩn xác suất Platt/Isotonic, nén prompt thích ứng, bộ nhớ phân cấp và đồ thị 3D Pareto Frontier WebGL.',
    },
    highlights: {
      en: [
        { icon: 'chart', text: '-81.0% API cost & -64% p50 latency (420ms → 150ms)' },
        { icon: 'brain', text: '98.4% pass rate on 500 VMLU, UIT-ViQuAD & Legal-QA items' },
        { icon: 'layers', text: '≥95% named-entity retention under context compaction' },
      ],
      vi: [
        { icon: 'chart', text: 'Giảm 81,0% chi phí API & 64% độ trễ p50 (420ms → 150ms)' },
        { icon: 'brain', text: 'Đạt 98,4% pass rate trên 500 mẫu VMLU, UIT-ViQuAD & Legal-QA' },
        { icon: 'layers', text: 'Bảo toàn ≥95% thực thể quan trọng khi nén lịch sử hội thoại' },
      ],
    },
    metrics: [
      { label: { en: 'Cost Reduction', vi: 'Tiết kiệm chi phí' }, value: '-81.0% Token Spend' },
      { label: { en: 'Median Latency', vi: 'Độ trễ trung vị p50' }, value: '150ms (-64%)' },
      { label: { en: 'Benchmark Quality', vi: 'Chất lượng 500 mẫu VI' }, value: '98.4% Pass Rate' },
      { label: { en: 'Entity Retention', vi: 'Bảo toàn thực thể' }, value: '≥95.0%' },
    ],
    pipeline: {
      en: [
        { title: '6-Query Attention Router', desc: 'Predicts query reasoning difficulty without heavyweight LLM judge overhead.' },
        { title: 'Platt / Isotonic Calibration', desc: 'Aligns router confidence scores to empirical success probabilities.' },
        { title: '3D Pareto Frontier', desc: 'Interactive WebGL trade-off surface across Cost × Latency × Quality for budget pinning.' },
        { title: 'Hierarchical Memory', desc: 'Distills conversation state while locking numerical & entity spans above 95% fidelity.' },
      ],
      vi: [
        { title: 'Router 6-Query Attention', desc: 'Ước lượng độ khó suy luận ngay từ đầu vào mà không cần gọi mô hình trọng tài nặng.' },
        { title: 'Hiệu chuẩn Platt / Isotonic', desc: 'Khớp điểm tin cậy của router với xác suất trả lời đúng thực nghiệm.' },
        { title: 'Biên Pareto 3D WebGL', desc: 'Không gian trực quan hóa 3 chiều Chi phí × Độ trễ × Chất lượng theo ngân sách.' },
        { title: 'Bộ nhớ phân cấp', desc: 'Tóm tắt ngữ cảnh phiên chat nhưng khóa chặt các thực thể và con số trên 95%.' },
      ],
    },
    tech: ['PyTorch', '6-Query Attention', 'Platt / Isotonic', 'FastAPI', 'Next.js', 'WebGL 3D', 'VMLU / ViQuAD'],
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
      { src: acdclipOverallGif, label: { en: 'Animated Overview (GIF)', vi: 'Mô phỏng Động (GIF)' } },
      { src: acdclipArch, label: { en: 'HPA-DSR Architecture', vi: 'Kiến trúc HPA-DSR' } },
      { src: acdclipCover, label: { en: 'Medical & VisA Heatmaps', vi: 'Bản đồ Nhiệt Y sinh & VisA' } },
    ],
    platforms: ['PyTorch', 'Research', 'Vision-Language'],
    github: 'https://github.com/XLaiHuy/ACD-CLIP-Plus',
    demo: null,
    title: {
      en: 'ACD-CLIP++',
      vi: 'ACD-CLIP++',
    },
    tagline: {
      en: 'Zero-Shot Anomaly Detection with Family-Safe Prompt Anchoring',
      vi: 'Nghiên cứu Zero-Shot Anomaly Detection đa miền Y sinh & Công nghiệp',
    },
    summary: {
      en: 'Extends baseline ACD-CLIP for cross-domain Zero-Shot Anomaly Detection via Hybrid Prompt Adaptation with Dual-Space Regularization (HPA-DSR) and Family-Safe Anchoring (rho = 0.10 gradient cap), preventing prompt collapse across industrial & medical datasets.',
      vi: 'Cải tiến mô hình ACD-CLIP cho bài toán phát hiện bất thường zero-shot đa miền bằng cơ chế HPA-DSR và Neo an toàn (Family-Safe Anchoring ρ = 0,10), ngăn trượt ngữ nghĩa giữa dữ liệu công nghiệp và ảnh nội soi y khoa.',
    },
    highlights: {
      en: [
        { icon: 'layers', text: '91.19% mean pixel AUROC / 43.70% AP across 6 unseen datasets' },
        { icon: 'zap', text: '+0.34 AUROC & +3.74 AP gain on CVC-ClinicDB medical polyps' },
        { icon: 'chart', text: '+0.38 AUROC & +3.90 AP gain on Kvasir unseen zero-shot benchmark' },
      ],
      vi: [
        { icon: 'layers', text: 'Đạt 91,19% pixel AUROC / 43,70% AP trên 6 tập chưa thấy' },
        { icon: 'zap', text: 'Tăng +0,34 AUROC & +3,74 AP trên tập nội soi CVC-ClinicDB' },
        { icon: 'chart', text: 'Tăng +0,38 AUROC & +3,90 AP trên tập y sinh Kvasir zero-shot' },
      ],
    },
    metrics: [
      { label: { en: '6-Dataset Mean pAUROC', vi: 'Trung bình pAUROC (6 tập)' }, value: '91.19%' },
      { label: { en: 'Mean Pixel AP', vi: 'Trung bình Pixel AP' }, value: '43.70%' },
      { label: { en: 'CVC-ClinicDB Gain', vi: 'Cải thiện CVC-ClinicDB' }, value: '+3.74 AP / +0.34 AUROC' },
      { label: { en: 'Gradient Budget Cap', vi: 'Ngưỡng neo ρ' }, value: 'ρ = 0.10 Safe Anchor' },
    ],
    pipeline: {
      en: [
        { title: 'Dual-Space Regularization', desc: 'Aligns visual patch geometry and textual normality/anomaly prompt manifolds (HPA-DSR).' },
        { title: 'Family-Safe Anchoring', desc: 'Constrains gradient updates with ρ = 0.10 budget to preserve zero-shot transferability.' },
        { title: 'Multi-Scale Patch Fusion', desc: 'Extracts fine defect contours on both metallic surfaces and medical mucosa.' },
        { title: '6-Dataset Cross-Benchmark', desc: 'Zero-shot evaluated on MVTec AD, VisA, MPDD, CVC-ClinicDB, Kvasir, and ISIC.' },
      ],
      vi: [
        { title: 'HPA-DSR Không gian kép', desc: 'Điều chuẩn đồng thời đặc trưng patch thị giác và không gian prompt bình thường/bất thường.' },
        { title: 'Family-Safe Anchoring', desc: 'Khống chế ngân sách gradient ρ = 0,10 giữ vững khả năng tổng quát hóa zero-shot.' },
        { title: 'Hòa trộn đa tỷ lệ', desc: 'Tái tạo chính xác ranh giới khuyết tật vi mô trên kim loại lẫn niêm mạc y khoa.' },
        { title: 'Kiểm chứng 6 tập chuẩn', desc: 'Đo chéo zero-shot hoàn toàn trên MVTec AD, VisA, MPDD, CVC-ClinicDB, Kvasir, ISIC.' },
      ],
    },
    tech: ['PyTorch', 'OpenCLIP ViT', 'HPA-DSR', 'Zero-Shot VLM', 'MVTec / VisA / Kvasir', 'CUDA'],
  },
  {
    id: 'signemo',
    hallId: 'vision-multimodal',
    featured: false,
    cover: signemoCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: signemoCover, label: { en: 'Signemo Overview UI', vi: 'Giao diện Tổng quan' } },
      { src: signemoConversation, label: { en: 'On-Device Live Session', vi: 'Phiên Hội thoại On-Device' } },
    ],
    platforms: ['PWA', 'WebGPU / WASM', 'On-Device AI'],
    github: 'https://github.com/XLaiHuy/Sign-Emotion',
    demo: 'https://sign-emotion.vercel.app/',
    title: {
      en: 'Signemo PWA',
      vi: 'Signemo PWA',
    },
    tagline: {
      en: '100% On-Device Vietnamese Sign Language & Affect Accessibility PWA',
      vi: 'PWA Trợ năng 100% On-Device: Nhận dạng Giọng nói, Cảm xúc & Ký hiệu Việt Nam',
    },
    summary: {
      en: 'Offline-first accessibility Progressive Web App executing Vietnamese speech recognition, facial affect tracking, and authentic VSL video lookup strictly inside the user’s browser via WebGPU and ONNX Runtime Web—zero audio or camera frames leave the device.',
      vi: 'Ứng dụng PWA trợ năng chạy hoàn toàn ngoại tuyến ngay trong trình duyệt qua WebGPU & ONNX Runtime Web: hợp nhất ASR tiếng Việt, nhận diện cảm xúc khuôn mặt và 100 video Ngôn ngữ Ký hiệu Việt Nam (VSL), không gửi dữ liệu lên server.',
    },
    highlights: {
      en: [
        { icon: 'cpu', text: 'WebGPU + WASM runtime with zero cloud audio upload' },
        { icon: 'brain', text: 'PhoWhisper-tiny & Gipformer 1.5 RNN-T Vietnamese ASR' },
        { icon: 'camera', text: 'MediaPipe + EfficientNet-B0/B2 affect & 100 VSL H.264 clips' },
      ],
      vi: [
        { icon: 'cpu', text: 'Chạy 100% trên WebGPU + WASM, tuyệt đối riêng tư không lên cloud' },
        { icon: 'brain', text: 'Nhận dạng giọng nói tiếng Việt PhoWhisper-tiny & Gipformer 1.5 RNN-T' },
        { icon: 'camera', text: 'MediaPipe + EfficientNet-B0/B2 cảm xúc & kho 100 video VSL H.264' },
      ],
    },
    metrics: [
      { label: { en: 'Privacy Footprint', vi: 'Quyền riêng tư' }, value: '0 Cloud Uploads' },
      { label: { en: 'VSL Lexicon Library', vi: 'Kho video Ký hiệu' }, value: '100 H.264 VSL Clips' },
      { label: { en: 'ASR Backbone', vi: 'Nhận dạng tiếng Việt' }, value: 'PhoWhisper / RNN-T' },
      { label: { en: 'Runtime Engines', vi: 'Nền tảng suy luận' }, value: 'WebGPU + ONNX Web' },
    ],
    pipeline: {
      en: [
        { title: 'Audio Capture & VAD', desc: 'Captures local microphone frames in-browser without transmitting audio chunks.' },
        { title: 'Streaming Vietnamese ASR', desc: 'Decodes speech via PhoWhisper-tiny / Gipformer 1.5 RNN-T in WebGPU/WASM.' },
        { title: 'Facial Affect Fusion', desc: 'Tracks expression intensity via MediaPipe Face Mesh + EfficientNet-B0/B2 EmotiEffLib.' },
        { title: 'VSL Replay & Haptics', desc: 'Triggers cached H.264 Vietnamese Sign Language clips and haptic cues offline.' },
      ],
      vi: [
        { title: 'Thu âm cục bộ & VAD', desc: 'Tách đoạn giọng nói ngay trên trình duyệt, không truyền dữ liệu microphone ra ngoài.' },
        { title: 'ASR tiếng Việt On-Device', desc: 'Giải mã tiếng Việt thời gian thực qua PhoWhisper-tiny & Gipformer 1.5 RNN-T.' },
        { title: 'Hòa trộn cảm xúc mặt', desc: 'Kết hợp MediaPipe Face Mesh và EfficientNet-B0/B2 đọc sắc thái người nói.' },
        { title: 'Phát VSL & Phản hồi rung', desc: 'Ánh xạ sang 100 clip ký hiệu H.264 cache sẵn kèm rung haptic trên di động.' },
      ],
    },
    tech: ['WebGPU', 'ONNX Runtime Web', 'WebAssembly', 'PhoWhisper-tiny', 'Gipformer RNN-T', 'MediaPipe', 'EfficientNet', 'React'],
  },
  {
    id: 'aibox',
    hallId: 'edge-geoai',
    featured: true,
    cover: aiboxCover,
    coverFit: 'contain',
    coverBg: '#f8fafc',
    coverPosition: '50% 50%',
    visuals: [
      { src: aiboxCover, label: { en: '4-Tier Edge Architecture', vi: 'Kiến trúc 4 Tầng AI Box' } },
      { src: aiboxBench, label: { en: '20-Cam Jetson Benchmark', vi: 'Benchmark 20 Camera Jetson' } },
    ],
    platforms: ['Edge AI Box', 'Jetson Orin', 'Integrated System'],
    github: null,
    demo: null,
    title: {
      en: 'CyberTech Edge AI Box & Camera Platform',
      vi: 'Hệ thống Edge AI Box & Camera GOVI (CyberTech)',
    },
    tagline: {
      en: 'Production Jetson Orin Nano 4GB System • 16 → 20 RTSP Streams',
      vi: 'Hệ thống Sản xuất trên Jetson Orin Nano 4GB • Nâng tải 16 → 20 luồng RTSP',
    },
    summary: {
      en: '4-tier embedded video analytics engine running concurrently on 4GB Unified Memory NVIDIA Jetson Orin Nano (10W): shared RTSP decoder, adaptive motion filter, TTL-governed ONNX CUDA scheduler, ByteTrack/OSNet Re-ID/ALPR, and zero-loss SQLite-to-RabbitMQ sync.',
      vi: 'Động cơ phân tích hình ảnh 4 tầng chạy trên NVIDIA Jetson Orin Nano 4GB RAM: giải mã RTSP dùng chung, lọc cảnh tĩnh theo chuyển động, điều phối ONNX CUDA giới hạn VRAM 768MB, ByteTrack/OSNet Re-ID/ALPR và đồng bộ SQLite không mất gói.',
    },
    highlights: {
      en: [
        { icon: 'cpu', text: '+162.1% 20-cam throughput (14.79 → 38.76 AI FPS at 10W)' },
        { icon: 'layers', text: 'ONNX GPU cap ≤768MB + tmpfs RAM staging (0 OOM crashes)' },
        { icon: 'server', text: 'Offline SQLite WAL buffer syncing reliably to RabbitMQ + MinIO' },
      ],
      vi: [
        { icon: 'cpu', text: 'Tăng 162,1% thông lượng mốc 20 camera (14.79 → 38.76 AI FPS)' },
        { icon: 'layers', text: 'Trần GPU ONNX ≤768MB + tmpfs RAM disk triệt tiêu hoàn toàn OOM' },
        { icon: 'server', text: 'Bộ đệm SQLite WAL ngoại tuyến đồng bộ chuẩn xác về RabbitMQ + MinIO' },
      ],
    },
    metrics: [
      { label: { en: '20-Cam AI Throughput', vi: 'Thông lượng 20 Camera' }, value: '38.76 FPS (+162.1%)' },
      { label: { en: 'Per-Cam Stable Cadence', vi: 'Nhịp quét mỗi camera' }, value: '1.94 FPS/cam' },
      { label: { en: 'ONNX CUDA Ceiling', vi: 'Giới hạn VRAM GPU' }, value: '≤768 MB' },
      { label: { en: 'Scheduler Cap', vi: 'Trần suy luận global' }, value: '≤45 inf/sec' },
    ],
    pipeline: {
      en: [
        { title: 'Shared RTSP & Motion Gate', desc: 'Single decoder per camera (512×288 @ 10FPS) + <0.2ms CPU static filter cutting decode load.' },
        { title: 'TTL & Budget Scheduler', desc: 'Priority queue with TTL/generation tags + ≤768MB ONNX CUDA limit avoiding UMA thrashing.' },
        { title: 'ByteTrack, Re-ID & ALPR', desc: 'Multi-frame tracking, OSNet Re-ID, fair plate queue, and on-demand 1080p snapshot capture.' },
        { title: 'Zero-Loss Edge Sync', desc: 'tmpfs RAM staging deduplicated via UUID into SQLite WAL before ACKed RabbitMQ + MinIO push.' },
      ],
      vi: [
        { title: 'Giải mã RTSP & Lọc tĩnh', desc: '1 đầu giải mã chung (512×288 @ 10FPS) + lọc chuyển động CPU <0.2ms giảm mạnh băng thông.' },
        { title: 'Điều phối TTL & Giới hạn GPU', desc: 'Hàng đợi ưu tiên gắn TTL/phiên thế hệ kèm trần VRAM ≤768MB triệt tiêu sập băng thông UMA.' },
        { title: 'ByteTrack, Re-ID & ALPR', desc: 'Nối vết liên khung hình, nhận diện lại OSNet, hàng đợi biển số công bằng và chụp 1080p khi cần.' },
        { title: 'Đồng bộ Zero-Loss', desc: 'Lưu ảnh tạm trên tmpfs, khử lặp UUID qua SQLite WAL trước khi đẩy có ACK về RabbitMQ + MinIO.' },
      ],
    },
    tech: ['NVIDIA Jetson Orin', 'ONNX Runtime CUDA', 'YOLOX', 'ByteTrack', 'OSNet Re-ID', 'OpenCV', 'SQLite WAL', 'RabbitMQ', 'MinIO'],
  },
  {
    id: 'airsense',
    hallId: 'edge-geoai',
    featured: false,
    cover: airsenseCover,
    coverFit: 'cover',
    coverPosition: '50% 0%',
    visuals: [
      { src: airsenseCover, label: { en: 'Live MapLibre Web GIS', vi: 'Bản đồ Web GIS Thực tế' } },
      { src: airsenseSecondary, label: { en: 'AQI Analytics Studio', vi: 'Bảng Điều phối AQI & Lộ trình' } },
    ],
    platforms: ['Web GIS', 'GraphRAG', 'PostGIS'],
    github: 'https://github.com/XLaiHuy/AirSense-AI',
    demo: null,
    title: {
      en: 'AirSense AI',
      vi: 'AirSense AI',
    },
    tagline: {
      en: 'Hyperlocal Urban Air Quality Web GIS & Spatio-Temporal GraphRAG',
      vi: 'Nền tảng Web GIS Chất lượng Không khí & Spatio-Temporal GraphRAG',
    },
    summary: {
      en: 'Hyperlocal environmental intelligence platform spanning 6 Vietnamese cities. Combines a 60fps MapLibre GL vector engine with physics-aware Advection-Diffusion Kriging, Gemini Flash Spatio-Temporal GraphRAG causal plume tracing, and Multi-Objective A* clean-route planning.',
      vi: 'Nền tảng GIS giám sát & dự báo không khí siêu cục bộ cho 6 đô thị Việt Nam: động cơ bản đồ vector 60fps MapLibre GL, nội suy vật lý Advection-Diffusion Kriging, suy luận GraphRAG nguyên nhân ô nhiễm theo hướng gió và tìm đường sạch Multi-Objective A*.',
    },
    highlights: {
      en: [
        { icon: 'globe', text: '60fps MapLibre GL Web GIS covering 6 major Vietnamese cities' },
        { icon: 'brain', text: 'Spatio-Temporal GraphRAG explaining downwind PM2.5 plumes' },
        { icon: 'zap', text: 'Multi-Objective A* routing + Advection-Diffusion Kriging' },
      ],
      vi: [
        { icon: 'globe', text: 'Bản đồ vector Web GIS 60fps phủ dữ liệu 6 thành phố lớn Việt Nam' },
        { icon: 'brain', text: 'Spatio-Temporal GraphRAG truy vết luồng ô nhiễm xuôi chiều gió' },
        { icon: 'zap', text: 'Nội suy Advection-Diffusion Kriging & tìm đường sạch Multi-Objective A*' },
      ],
    },
    metrics: [
      { label: { en: 'City Coverage', vi: 'Độ phủ đô thị' }, value: '6 Vietnamese Cities' },
      { label: { en: 'Rendering Budget', vi: 'Hiệu năng bản đồ' }, value: '60 FPS Vector GL' },
      { label: { en: 'Spatial Interpolation', vi: 'Mô hình vật lý' }, value: 'Advection-Diffusion Kriging' },
      { label: { en: 'Clean Routing', vi: 'Thuật toán dẫn đường' }, value: 'Multi-Objective A*' },
    ],
    pipeline: {
      en: [
        { title: 'PostGIS Sensor Ingestion', desc: 'Aggregates urban air station and wind vector streams across 6 Vietnamese metro areas.' },
        { title: 'Advection-Diffusion Kriging', desc: 'Models wind-drifted PM2.5 dispersion fields rather than naive isotropic smoothing.' },
        { title: 'Spatio-Temporal GraphRAG', desc: 'Links traffic corridors, industrial zones, and weather nodes via Gemini Flash causal prompts.' },
        { title: 'Multi-Objective A* Router', desc: 'Balances travel time against cumulative PM2.5 inhalation dose in MapLibre GL.' },
      ],
      vi: [
        { title: 'Thu thập PostGIS', desc: 'Chuẩn hóa trạm quan trắc không khí và vector hướng gió thời gian thực cho 6 thành phố.' },
        { title: 'Advection-Diffusion Kriging', desc: 'Mô hình hóa khuếch tán hạt bụi theo gió thay vì nội suy đẳng hướng thông thường.' },
        { title: 'Spatio-Temporal GraphRAG', desc: 'Kết nối nút giao thông, công nghiệp và khí tượng để giải thích nguồn phát tán bằng Gemini Flash.' },
        { title: 'Tìm đường Multi-Objective A*', desc: 'Tối ưu đồng thời thời gian di chuyển và tổng lượng PM2.5 hít phải trên MapLibre GL.' },
      ],
    },
    tech: ['FastAPI', 'Next.js', 'MapLibre GL', 'PostgreSQL / PostGIS', 'Spatio-Temporal GraphRAG', 'Gemini Flash', 'Docker'],
  },
];

export const TECH_MARQUEE = [
  'PyTorch',
  'NVIDIA Jetson Orin',
  'ONNX Runtime CUDA',
  'GPT-6 Luna / Multi-LLM',
  'Docker Compose',
  'Oracle Cloud (OCI)',
  'FastAPI',
  'PostgreSQL 16 + PostGIS',
  'Redis 7',
  'RabbitMQ + MinIO',
  'YOLOX + ByteTrack',
  'OSNet Re-ID',
  'OpenCLIP VLM',
  'WebGPU + WASM',
  'MapLibre GL',
];
