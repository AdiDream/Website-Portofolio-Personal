/**
* Template Name: EasyFolio
* Template URL: https://bootstrapmade.com/easyfolio-bootstrap-portfolio-template/
* Updated: Feb 21 2025 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Toggle extra items visibility (Projects & Certificates)
   */
  let currentLang = 'en'; // default English

  function getToggleLabels(btnId) {
    if (btnId === 'toggle-projects-btn') {
      return currentLang === 'id'
        ? { show: 'Tampilkan Semua Proyek', hide: 'Sembunyikan Proyek' }
        : { show: 'Show All Projects', hide: 'Hide Projects' };
    }
    return currentLang === 'id'
      ? { show: 'Tampilkan Semua Sertifikat', hide: 'Sembunyikan Sertifikat' }
      : { show: 'Show All Certificates', hide: 'Hide Certificates' };
  }

  function setupExpandToggle(btnId, containerId, sectionId) {
    const btn = document.getElementById(btnId);
    const container = document.getElementById(containerId);
    if (!btn || !container) return;

    const count = container.querySelectorAll('.portfolio-item').length;
    const textEl = btn.querySelector('.btn-text');
    const labels = getToggleLabels(btnId);
    if (textEl) textEl.textContent = `${labels.show} (${count})`;

    btn.addEventListener('click', () => {
      const isHidden = container.classList.toggle('d-none');
      const isExpanded = !isHidden;
      btn.setAttribute('aria-expanded', String(isExpanded));
      const curLabels = getToggleLabels(btnId);
      if (textEl) textEl.textContent = isExpanded ? curLabels.hide : `${curLabels.show} (${count})`;
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-chevron-down', !isExpanded);
        icon.classList.toggle('bi-chevron-up', isExpanded);
      }
      if (isExpanded && typeof AOS !== 'undefined') {
        AOS.refresh();
      } else if (!isExpanded) {
        const section = document.getElementById(sectionId);
        if (section && window.scrollY > section.offsetTop + 300) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  setupExpandToggle('toggle-projects-btn', 'extra-projects', 'projects');
  setupExpandToggle('toggle-certs-btn', 'extra-certs', 'portfolio');

  /**
   * Project / Certificate Detail Overlay
   */
  window.openDetail = function(el) {
    const card = el.closest('.portfolio-card');
    if (!card) return;
    const overlay = document.getElementById('detail-overlay');
    const img = card.querySelector('.portfolio-image img');
    const content = card.querySelector('.portfolio-content');
    if (!overlay || !content) return;

    const title = content.querySelector('h3');
    const desc = content.querySelector('p');
    const category = content.querySelector('.category');

    document.getElementById('detail-img').src = img ? img.src : '';
    document.getElementById('detail-img').alt = title ? title.textContent : '';
    document.getElementById('detail-title').textContent = title ? title.textContent : '';
    document.getElementById('detail-desc').textContent = desc ? desc.textContent : '';
    document.getElementById('detail-category').textContent = category ? category.textContent : '';

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    overlay.scrollTop = 0;
  };

  window.closeDetail = function() {
    const overlay = document.getElementById('detail-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  // Close detail overlay, skill modal & CV overlay with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      window.closeDetail();
      window.closeSkillModal();
      window.closeCvOverlay();
    }
  });

  /**
   * Technical Skills Modal (dark tag boxes + back/swipe support)
   */
  const SKILL_DATA = {
    networking: {
      title: 'Networking',
      items: [
        'TCP/IP', 'IPv4 addressing', 'Subnetting', 'Routing and switching',
        'VLANs', 'DHCP', 'NAT', 'OSPF', 'VPN', 'L2TP', 'BGP', 'PPPoE',
        'STP', 'Load Balancing', 'Failover', 'HSRP', 'QoS', 'ACL',
        'ARP table verification', 'Network troubleshooting'
      ]
    },
    devices: {
      title: 'Network Devices and Security',
      items: [
        'MikroTik RouterOS', 'Winbox', 'Cisco IOS lab fundamentals',
        'MikroTik firewall configuration', 'FortiGate firewall fundamentals',
        'FortiOS CLI Basic', 'FortiManager integration', 'Firewall staging',
        'Firmware updates', 'Port configuration'
      ]
    },
    monitoring: {
      title: 'Network Monitoring and Management',
      items: [
        'Zabbix', 'The Dude', 'MRTG', 'WAN connectivity monitoring',
        'Network interface monitoring', 'SD-WAN Fortinet monitoring',
        'Performance SLA monitoring'
      ]
    },
    labtools: {
      title: 'Monitoring and Lab Tools',
      items: [
        'Cisco Packet Tracer', 'GNS3', 'PNETLab', 'VMware Workstation',
        'VirtualBox', 'MobaExtrem', 'EnSP Free'
      ]
    },
    telecom: {
      title: 'Telecommunications Infrastructure Exposure',
      items: [
        'Huawei OLT', 'OTN', 'Metro systems', 'ODF/ODP/OTB',
        'Fiber-optic infrastructure', 'OTDR', 'OPM', 'ATS',
        'Gensets', 'Rectifiers', 'DCDB/DCPDB', 'Backup batteries',
        'UTP Cabling', 'Fiber Optic Installation', 'Network Media Termination'
      ]
    },
    os: {
      title: 'Operating Systems',
      items: [
        'Windows fundamentals', 'Linux fundamentals', 'Basic command-line operations'
      ]
    },
    cctv: {
      title: 'CCTV Systems',
      items: [
        'CCTV camera installation', 'Basic DVR/NVR configuration',
        'Camera connectivity setup', 'Basic troubleshooting of CCTV systems'
      ]
    }
  };

  window.openSkillModal = function(key) {
    const data = SKILL_DATA[key];
    const modal = document.getElementById('skill-modal');
    if (!data || !modal) return;

    document.getElementById('skill-modal-title').textContent = data.title;
    const tagsEl = document.getElementById('skill-modal-tags');
    tagsEl.innerHTML = '';
    data.items.forEach(item => {
      const span = document.createElement('span');
      span.className = 'skill-modal-tag';
      span.textContent = item;
      tagsEl.appendChild(span);
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (!history.state || !history.state.skillModal) {
      history.pushState({ skillModal: true }, '');
    }
  };

  window.closeSkillModal = function(fromPopState) {
    const modal = document.getElementById('skill-modal');
    if (!modal || !modal.classList.contains('active')) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (!fromPopState && history.state && history.state.skillModal) {
      history.back();
    }
  };

  window.addEventListener('popstate', function() {
    window.closeSkillModal(true);
    window.closeCvOverlay(true);
  });

  /**
   * CV Viewer Overlay (with Back & Download PDF)
   */
  window.openCvOverlay = function() {
    const overlay = document.getElementById('cv-overlay');
    if (!overlay) return;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    overlay.scrollTop = 0;
    if (!history.state || !history.state.cvOverlay) {
      history.pushState({ cvOverlay: true }, '');
    }
  };

  window.closeCvOverlay = function(fromPopState) {
    const overlay = document.getElementById('cv-overlay');
    if (!overlay || !overlay.classList.contains('active')) return;
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (!fromPopState && history.state && history.state.cvOverlay) {
      history.back();
    }
  };

  // ============================================================
  // Language Toggle (EN ↔ ID)
  // Default = EN (English). Click toggles to ID (Indonesian).
  // ============================================================
  const TRANSLATIONS = {
    // NAV
    nav: {
      en: ['Home', 'About', 'Resume', 'Projects', 'Certificate', 'Contact'],
      id: ['Beranda', 'Tentang', 'Resume', 'Proyek', 'Sertifikat', 'Kontak']
    },
    // HERO
    heroHeading: {
      en: 'Engineering Reliable Networks, Connecting Digital Infrastructure.',
      id: 'Membangun Jaringan Handal, Menghubungkan Infrastruktur Digital.'
    },
    heroDesc: {
      en: 'Network Engineer focused on Network Infrastructure and Network Operations, developing expertise in building, managing, and maintaining reliable networks — from NOC operations to enterprise infrastructure and Cloud Networking.',
      id: 'Network Engineer yang berfokus pada Infrastruktur Jaringan dan Operasi Jaringan, mengembangkan keahlian dalam membangun, mengelola, dan memelihara jaringan yang handal — dari operasi NOC hingga infrastruktur enterprise dan Cloud Networking.'
    },
    heroBtn1: { en: 'View My Work', id: 'Lihat Karya Saya' },
    heroBtn2: { en: "Let's Connect", id: 'Hubungi Saya' },
    heroStat1Label: { en: 'Year Experience', id: 'Tahun Pengalaman' },
    heroStat2Label: { en: 'Projects Completed', id: 'Proyek Selesai' },
    heroStat3Label: { en: 'Certifications', id: 'Sertifikasi' },
    // ABOUT
    aboutTitle: { en: 'About', id: 'Tentang' },
    aboutDesc: {
      en: "Hi, I\u2019m a Computer and Network Engineering student with a strong interest in Network Infrastructure, Network Operations, and Network Security. My journey in networking has been shaped by hands-on lab projects, MTCNA and MTCRE certifications, internship experience at Telkom Infrastruktur Indonesia (TIF) / InfraNexia, and freelance project involvement at Digiserve by Telkom Indonesia.<br /><br />Through these experiences, I\u2019ve built a foundation in routing & switching, MikroTik, network monitoring, and network infrastructure operations. I\u2019m committed to growing as a Network Engineer, strengthening my technical capabilities, and exploring Cloud Networking and modern infrastructure technologies.",
      id: "Halo, saya mahasiswa Teknik Komputer dan Jaringan dengan minat kuat di bidang Infrastruktur Jaringan, Operasi Jaringan, dan Keamanan Jaringan. Perjalanan saya di dunia networking dibentuk oleh proyek lab hands-on, sertifikasi MTCNA dan MTCRE, pengalaman magang di Telkom Infrastruktur Indonesia (TIF) / InfraNexia, dan keterlibatan proyek freelance di Digiserve by Telkom Indonesia.<br /><br />Melalui pengalaman-pengalaman ini, saya telah membangun fondasi di routing & switching, MikroTik, monitoring jaringan, dan operasi infrastruktur jaringan. Saya berkomitmen untuk berkembang sebagai Network Engineer, memperkuat kemampuan teknis, dan mengeksplorasi Cloud Networking dan teknologi infrastruktur modern."
    },
    aboutSubtitle: { en: 'About Me', id: 'Tentang Saya' },
    aboutInfoLabels: {
      en: ['Nama', 'Nomor', 'Usia', 'Email', 'Posisi Terakhir', 'Domisili'],
      id: ['Nama', 'Nomor', 'Usia', 'Email', 'Posisi Terakhir', 'Domisili']
    },
    // SKILLS
    skillsTitle: { en: 'My skills', id: 'Keahlian Saya' },
    skillsDesc: {
      en: 'Technical skills in designing, configuring, and securing network infrastructure.',
      id: 'Keahlian teknis dalam merancang, mengonfigurasi, dan mengamankan infrastruktur jaringan.'
    },
    // TOOLS
    toolsTitle: { en: 'Tools I use', id: 'Tools yang Saya Gunakan' },
    toolsDesc: {
      en: 'Tools and platforms I use to build and manage network infrastructure.',
      id: 'Tools dan platform yang saya gunakan untuk membangun dan mengelola infrastruktur jaringan.'
    },
    // RESUME
    resumeTitle: { en: 'Resume', id: 'Resume' },
    resumeDesc: {
      en: 'My professional experience and background in networking.',
      id: 'Pengalaman dan latar belakang profesional saya di dunia networking.'
    },
    resumeWork: { en: 'Work Experience', id: 'Pengalaman Kerja' },
    resumeWorkDesc: {
      en: 'My professional journey in networking and telecommunications infrastructure.',
      id: 'Perjalanan profesional saya di bidang jaringan dan infrastruktur telekomunikasi.'
    },
    resumeProjects: { en: 'Projects', id: 'Proyek' },
    resumeProjectsDesc: {
      en: 'Hands-on projects I have worked on.',
      id: 'Proyek hands-on yang telah saya kerjakan.'
    },
    resumeOther: { en: 'Other Experience', id: 'Pengalaman Lainnya' },
    resumeOtherDesc: {
      en: 'Other experiences that enrich my skills.',
      id: 'Pengalaman lain yang memperkaya kemampuan saya.'
    },
    resumeEdu: { en: 'My Education', id: 'Pendidikan Saya' },
    resumeEduDesc: {
      en: 'Educational background that forms the foundation of my interest in network technology.',
      id: 'Latar belakang pendidikan yang menjadi dasar ketertarikan saya di bidang teknologi jaringan.'
    },
    // PROJECTS SECTION
    projectsTitle: { en: 'Projects', id: 'Proyek' },
    projectsDesc: {
      en: 'Networking and web projects I have worked on.',
      id: 'Beberapa proyek jaringan dan web yang pernah saya kerjakan.'
    },
    projectsShowAll: { en: 'Show All Projects', id: 'Tampilkan Semua Proyek' },
    projectsHide: { en: 'Hide Projects', id: 'Sembunyikan Proyek' },
    // CERTIFICATE SECTION
    certTitle: { en: 'Certificate', id: 'Sertifikat' },
    certDesc: {
      en: 'Certifications I have earned as a commitment to continuous learning and growth in networking.',
      id: 'Sertifikasi yang saya raih sebagai bentuk komitmen untuk terus belajar dan berkembang di dunia jaringan.'
    },
    certShowAll: { en: 'Show All Certificates (15)', id: 'Tampilkan Semua Sertifikat (15)' },
    certHide: { en: 'Hide Certificates', id: 'Sembunyikan Sertifikat' },
    // FAQ
    faqTitle: { en: 'Frequently Asked Questions', id: 'Pertanyaan yang Sering Diajukan' },
    faqDesc: {
      en: 'Commonly asked questions about my background, skills, and how to reach me.',
      id: 'Beberapa pertanyaan yang sering ditanyakan seputar latar belakang, keahlian, dan cara menghubungi saya.'
    },
    faqQ1: { en: 'What certifications do you hold in networking?', id: 'Apa saja sertifikasi yang kamu miliki di bidang jaringan?' },
    faqA1: {
      en: 'I currently hold MTCNA and MTCRE certifications from MikroTik, Fortinet Certified Network Security Support Engineer, Fortinet Certified FortiGate Administrator, and CCNA Netacad Academy (ITN, SRWE, ENSA) from Cisco.',
      id: 'Saat ini saya memiliki sertifikasi MTCNA dan MTCRE dari MikroTik, Fortinet Certified Network Security Support Engineer, Fortinet Certified FortiGate Administrator, serta CCNA Netacad Academy (ITN, SRWE, ENSA) dari Cisco.'
    },
    faqQ2: { en: 'Are you open to freelance or project collaboration?', id: 'Apakah kamu terbuka untuk freelance/kolaborasi project?' },
    faqA2: {
      en: "Yes, I'm open to discussions and project collaborations, especially those related to networking and IT infrastructure. Feel free to contact me through the contact form or email to discuss further.",
      id: 'Ya, saya terbuka untuk diskusi maupun kolaborasi project, terutama yang berkaitan dengan jaringan dan infrastruktur IT. Silakan hubungi saya melalui form kontak atau email untuk membahas lebih lanjut.'
    },
    faqQ3: { en: 'Which city do you live in and are you open to remote work?', id: 'Di kota mana kamu berdomisili dan apakah bersedia remote?' },
    faqA3: {
      en: "I'm based in Sidoarjo, East Java. For work or collaboration opportunities, I'm open to remote or hybrid arrangements, depending on the project requirements.",
      id: 'Saya berdomisili di Sidoarjo, Jawa Timur. Untuk pekerjaan atau kolaborasi yang memungkinkan, saya terbuka dengan skema remote maupun hybrid, tergantung kebutuhan project.'
    },
    // CONTACT
    contactHeading: {
      en: 'Interested in a Discussion or Collaboration?',
      id: 'Tertarik Berdiskusi atau Bekerja Sama?'
    },
    contactDesc: {
      en: "Open for discussions about networking, collaboration opportunities, or just chatting about technology. Don't hesitate to reach out through the form or the contact info below.",
      id: 'Terbuka untuk diskusi seputar jaringan Internet, peluang kolaborasi, atau sekadar ngobrol soal teknologi. Jangan ragu untuk menghubungi saya melalui form di samping atau kontak langsung di bawah ini.'
    },
    contactFormTitle: { en: 'Send a Message', id: 'Kirim Pesan' },
    contactFormName: { en: 'Your Name', id: 'Nama Anda' },
    contactFormEmail: { en: 'Your Email', id: 'Email Anda' },
    contactFormSubject: { en: 'Subject', id: 'Subjek' },
    contactFormMessage: { en: 'Your Message', id: 'Pesan Anda' },
    contactFormBtn: { en: 'Send Message', id: 'Kirim Pesan' },
    contactFormLoading: { en: 'Sending...', id: 'Mengirim...' },
    contactFormSent: { en: 'Your message has been sent. Thank you!', id: 'Pesan Anda telah terkirim. Terima kasih!' },
    cvLink: { en: 'View CV. Muhammad Adian Ramadhan', id: 'Lihat CV. Muhammad Adian Ramadhan' },

    // PROJECT CARDS (categories + descriptions, ordered by DOM)
    projectCategories: {
      en: ['Network Security','Networking','Networking','Network Security','Automation & AI','Telecommunications Infrastructure','Technical Writing & Networking','Technical Writing & Networking','Training & Mentoring','Training & Mentoring','Web & E-Commerce','Web Application','Web Application','Network Design & Simulation','Wireless & Network Design','Graphic Design','AI & Creative Design','Electrical & CAD Design','Electrical Engineering','Automation & Control Systems','Networking','Networking','Networking','Networking','Networking','Network Security','Routing & Switching','Network Topology & Superlab'],
      id: ['Keamanan Jaringan','Jaringan','Jaringan','Keamanan Jaringan','Otomasi & AI','Infrastruktur Telekomunikasi','Penulisan Teknis & Jaringan','Penulisan Teknis & Jaringan','Pelatihan & Mentoring','Pelatihan & Mentoring','Web & E-Commerce','Aplikasi Web','Aplikasi Web','Desain Jaringan & Simulasi','Wireless & Desain Jaringan','Desain Grafis','AI & Desain Kreatif','Elektrikal & Desain CAD','Teknik Kelistrikan','Otomasi & Sistem Kontrol','Jaringan','Jaringan','Jaringan','Jaringan','Jaringan','Keamanan Jaringan','Routing & Switching','Topologi Jaringan & Superlab']
    },
    projectDescs: {
      en: [
        'Large-scale FortiGate 40F device migration and activation project (2,000+ sites), covering hardware preparation, firmware updates, port configuration, FortiManager integration, and remote monitoring & connectivity verification.',
        'Hands-on lab with physical Cisco routers and switches, OSPF routing, and MikroTik RouterOS as an internet gateway.',
        'Mini ISP infrastructure based on Fiber Optic, MikroTik RouterOS (DHCP, NAT, firewall, bandwidth management), Mikhmon voucher system, and network monitoring with The Dude.',
        'Basic FortiGate configuration including interface IP addressing, firewall policies, and SD-WAN implementation for internet connectivity and WAN management.',
        'Implementation and configuration of OpenClaw AI agent integrated with messaging platforms (Telegram/WhatsApp) for automated message responses, security hardening, and automation workflows.',
        'Operational support and Inside Plant projects on telecommunications infrastructure (Huawei OLT, OTN, OSN/Metro systems), server room housekeeping, fan/filter maintenance, and optical power measurement observations (OPM & OTDR).',
        'Authored a practical guidebook for MikroTik Certified Network Associate (MTCNA) certification preparation, covering networking fundamentals, routing, switching, firewall, QoS, VPN, and case studies with lab exercises.',
        'Authored a strategic guidebook "Beyond Your Limit: Labs for Building Professional Network Skills" covering 10 CCNA Superlab scenarios (routing-switching, traffic management, redundancy systems, and troubleshooting insights) in a step-by-step format.',
        'Presented a webinar on "Learning MikroTik Routing" with MTCRE material covering routing fundamentals, Static Routing (Redistribute), and Dynamic Routing (OSPF, Redundancy, Check Gateway) online via Google Meet.',
        'Presented at a computer networking seminar for vocational high school students in Bogor, sharing networking fundamentals and introducing the Network Engineer career path.',
        'Developed an ISP landing page website and NetFrayui mobile e-commerce interface for RT/RW Net internet services, featuring voucher package options, network performance information, and user authentication.',
        'Developed a Pesantren Management System web application for managing student data, teacher data, halaqah, memorization records, discipline & worship logs, and centralized monthly reports.',
        'Developed a Qurban App web application for qurban committee management, covering resident data, RT/RW areas, registrants (mudhohi), cattle & groups, digital coupon scanning, and slaughter progress monitoring.',
        'Designed network topologies using PNETLab and MikroTik architecture diagrams, including Multi-Area OSPF scenarios (Area 0, 1, 3, 4) with Frame Relay & LAN Switching, and VLAN Trunking topology (VLAN 10 & VLAN 20) on RouterBOARD.',
        'Designed wireless network topologies and Wi-Fi signal coverage simulation (AI Heatmap 2.4G/5G) using Ruijie Cloud for hotel building scenarios, including wall mapping, Access Point placement, and signal strength analysis (dBm).',
        'Created graphic design materials and digital promotional posters for a culinary SME (Kiki Culinary / Pempek Dapur Kiki) using Canva, including menu design, price catalogs, and social media promotional flyers.',
        'Explored prompt engineering and generative AI to produce high-quality commercial product photography visuals (ALTAIR, Frayui, and QQ) with lighting effects and realistic water splash effects.',
        'Designed electrical wiring diagrams (control circuits and 3-phase Forward-Reverse motor power circuits) using CAD software.',
        'Installation, assembly, and maintenance of industrial electrical panels (MCCB, magnetic contactors, thermal overload relays, timers, and terminal blocks) for motor control and power distribution systems.',
        'Practical installation and wiring of electro-pneumatic control systems based on PLC (Omron CP2E), including Double Acting Cylinder, solenoid valve, sensor, pressure regulator, and I/O control.',
        'Basic MikroTik router configuration using Winbox, including IP Address setup on interfaces, DHCP Client/Server, DNS, NAT Firewall, and local network connectivity testing.',
        'MikroTik RouterOS configuration via Winbox for Wireless CPE mode, Router/DHCP/NAT setup, and scheduled bandwidth management (Simple Queue) during working hours.',
        'NAT Firewall configuration (Network Address Translation) with srcnat chain and masquerade action on MikroTik RouterOS via Winbox to connect the local network to the internet.',
        'Bridge configuration on MikroTik RouterOS via Winbox to combine ether2 and wlan1 interfaces into a single bridge-lan network segment.',
        'Static Routing and Default Gateway (0.0.0.0/0) configuration on MikroTik RouterOS via Winbox (IP > Routes) to route traffic between network segments and internet gateway.',
        'Firewall Filter Rules configuration on MikroTik RouterOS via Winbox to restrict and secure ICMP (Ping) traffic with accept rules for specific IPs and drop rules for other access.',
        'Network simulation on Cisco Packet Tracer including Router IP interface configuration via IOS CLI, inter-segment connectivity testing (Ping), and Port Security implementation and verification on Switch (SW-KANAN1).',
        'Collection of 10 enterprise & institutional network topology design and implementation projects using Cisco Packet Tracer (VLAN, EtherChannel LACP/PAgP, VTP, Inter-VLAN Routing, EIGRP, OSPF, Redistribution, GRE Tunnel, HSRP, SSH, & Wireless).'
      ],
      id: [
        'Proyek migrasi dan aktivasi perangkat FortiGate 40F berskala besar (2.000+ site), mencakup hardware preparation, firmware update, port configuration, integrasi FortiManager, serta remote monitoring & verifikasi konektivitas.',
        'Lab praktik dengan router dan switch Cisco fisik, routing OSPF, dan MikroTik RouterOS sebagai gateway internet.',
        'Infrastruktur Mini ISP berbasis Fiber Optic, MikroTik RouterOS (DHCP, NAT, firewall, bandwidth management), sistem voucher Mikhmon, serta monitoring jaringan dengan The Dude.',
        'Konfigurasi dasar FortiGate meliputi interface IP addressing, firewall policies, dan implementasi SD-WAN untuk konektivitas internet serta manajemen WAN.',
        'Implementasi dan konfigurasi OpenClaw AI agent terintegrasi dengan platform messaging (Telegram/WhatsApp) untuk respons pesan otomatis, security hardening, dan alur kerja otomasi.',
        'Dukungan operasional dan proyek Inside Plant pada infrastruktur telekomunikasi (Huawei OLT, OTN, OSN/Metro systems), housekeeping server room, perawatan fan/filter, serta observasi pengukuran daya optik (OPM & OTDR).',
        'Menyusun buku panduan praktis persiapan sertifikasi MikroTik Certified Network Associate (MTCNA), mencakup dasar jaringan, routing, switching, firewall, QoS, VPN, serta studi kasus dan latihan lab.',
        'Menyusun buku panduan strategis \u201cBeyond Your Limit: Labs for Building Professional Network Skills\u201d yang membedah 10 skenario Superlab CCNA (routing-switching, manajemen trafik, sistem redundansi, hingga troubleshooting insight) secara step-by-step.',
        'Menjadi pemateri pada webinar \u201cBelajar Routing MikroTik\u201d dengan materi MTCRE meliputi dasar routing, Routing Static (Redistribute), serta Routing Dynamic (OSPF, Redundancy, Check Gateway) secara online via Google Meet.',
        'Menjadi pemateri dalam kegiatan seminar jaringan komputer bagi siswa SMK di Bogor, berbagi pemahaman fundamental jaringan dan pengenalan dunia kerja Network Engineer.',
        'Pengembangan website landing page ISP dan antarmuka mobile e-commerce NetFrayui untuk layanan internet RT/RW Net, dilengkapi pilihan paket voucher, informasi performa jaringan, dan autentikasi pengguna.',
        'Pengembangan aplikasi web Sistem Manajemen Pesantren untuk pengelolaan data santri, data ustadz, halaqah, input setoran hafalan, catatan adab & ibadah, serta laporan bulanan secara terpusat.',
        'Pengembangan aplikasi web Qurban App untuk manajemen panitia qurban, meliputi data warga, area RT/RW, pendaftar (mudhohi), data sapi & kelompok, scan kupon digital, serta monitoring progres pemotongan.',
        'Perancangan topologi jaringan menggunakan PNETLab dan diagram arsitektur MikroTik, meliputi skenario Multi-Area OSPF (Area 0, 1, 3, 4) dengan Frame Relay & LAN Switching, serta topologi VLAN Trunking (VLAN 10 & VLAN 20) pada RouterBOARD.',
        'Perancangan topologi jaringan nirkabel dan simulasi jangkauan sinyal Wi-Fi (AI Heatmap 2.4G/5G) menggunakan Ruijie Cloud untuk skenario gedung hotel, mencakup pemetaan dinding, penempatan Access Point, dan analisis kekuatan sinyal (dBm).',
        'Pembuatan materi desain grafis dan poster promosi digital untuk UMKM kuliner (Kiki Culinary / Pempek Dapur Kiki) menggunakan Canva, meliputi desain menu, katalog harga, dan flyer promosi media sosial.',
        'Eksplorasi prompt engineering dan generative AI untuk menghasilkan visual fotografi produk komersial berkualitas tinggi (ALTAIR, Frayui, dan QQ) dengan efek pencahayaan serta cipratan air realistis.',
        'Perancangan diagram pengawatan listrik (rangkaian kontrol dan rangkaian daya motor 3 fasa Forward-Reverse) menggunakan software CAD.',
        'Instalasi, perakitan, dan perawatan panel listrik industri (MCCB, kontaktor magnetik, thermal overload relay, timer, dan terminal block) untuk sistem kontrol dan distribusi daya motor.',
        'Praktikum instalasi dan pengkabelan sistem kontrol elektro-pneumatik berbasis PLC (Omron CP2E), meliputi Double Acting Cylinder, solenoid valve, sensor, pressure regulator, serta kontrol input/output.',
        'Konfigurasi dasar router MikroTik menggunakan Winbox, meliputi pengaturan IP Address pada interface, DHCP Client/Server, DNS, NAT Firewall, hingga pengujian konektivitas jaringan lokal.',
        'Konfigurasi MikroTik RouterOS melalui Winbox untuk mode Wireless CPE, pengaturan Router/DHCP/NAT, serta manajemen bandwidth terjadwal (Simple Queue) pada jam kerja.',
        'Konfigurasi Firewall NAT (Network Address Translation) dengan chain srcnat dan action masquerade pada MikroTik RouterOS melalui Winbox agar jaringan lokal dapat terhubung ke internet.',
        'Konfigurasi Bridge pada MikroTik RouterOS melalui Winbox untuk menggabungkan interface ether2 dan wlan1 ke dalam satu segmen jaringan bridge-lan.',
        'Konfigurasi Static Routing dan Default Gateway (0.0.0.0/0) pada MikroTik RouterOS melalui Winbox (IP > Routes) untuk mengarahkan trafik antar segmen jaringan dan gateway internet.',
        'Konfigurasi Firewall Filter Rules pada MikroTik RouterOS melalui Winbox untuk membatasi dan mengamankan akses trafik ICMP (Ping) dengan rule accept untuk IP tertentu dan drop untuk akses lainnya.',
        'Simulasi jaringan pada Cisco Packet Tracer meliputi konfigurasi IP interface Router melalui IOS CLI, pengujian konektivitas antar-segmen (Ping), serta implementasi dan verifikasi Port Security pada Switch (SW-KANAN1).',
        'Kumpulan 10 proyek desain dan implementasi topologi jaringan skala enterprise & institusi menggunakan Cisco Packet Tracer (VLAN, EtherChannel LACP/PAgP, VTP, Inter-VLAN Routing, EIGRP, OSPF, Redistribution, GRE Tunnel, HSRP, SSH, & Wireless).'
      ]
    },

    // CERTIFICATE CARDS (descriptions, ordered by DOM)
    certDescs: {
      en: [
        'Official MikroTik certification validating basic RouterOS configuration and management skills. ID: 2510NA7918 — 27 October 2025',
        'Engineer-level MikroTik certification validating advanced routing capabilities (OSPF, tunneling, VLAN). ID: 2511RE7510 — 28 November 2025',
        'Cisco Networking Academy (ENSA) certification — SMK IDN. Completion Date: 30 April 2026 | Cert ID: 472a0a06-9239-4e22-b15e-8564ca48229b',
        'Cisco Networking Academy (SRWE) certification — SMK IDN. Completion Date: 07 March 2026',
        'Cisco Networking Academy (ITN) certification — SMK IDN. Completion Date: 30 December 2025',
        'Official Fortinet Training Institute certification via Coursera — 19 May 2026 | Verify ID: MHV2DLUXTV1M',
        'Official Fortinet Training Institute certification via Coursera for FortiGate administration — 18 May 2026 | Verify ID: DY8ZP5Y7XZQW',
        'Cisco Networking Academy certification for basic network simulation with Cisco Packet Tracer — 18 November 2025',
        'Cisco Networking Academy certification for exploring network configurations using Cisco Packet Tracer — 14 January 2026',
        'Network security certification from Cisco Learning and Certifications via Coursera — 26 September 2025 | Verify ID: A4C8X2CUU6AX',
        'Introduction to Artificial Intelligence certification from Google Career Certificates via Coursera — 19 May 2026 | Verify ID: G46C71KF3AYS',
        'Computer networking fundamentals certification from Google via Coursera — 26 September 2025 | Verify ID: 31HS2XSJUGAA',
        'Basic networking certification from NVIDIA Training via Coursera — 23 September 2025 | Verify ID: 8NH1XI994XTM',
        'Award Certificate for participation and competence in IT Network Competition by ID-Networkers — Jakarta, 10 November 2026',
        'Certificate of Completion for EIGRP Fundamentals workshop by ID-Networkers (IDN.ID) — 30 July 2026 | No: WSIDN-757275721',
        'Participant certificate for webinar "Stop Cyber Threats Before They Happen: NGFW Solutions for SME" by ID-Networkers — 30 April 2026',
        'Digital Talent Scholarship Training Certificate (24 JP) by BPSDMP Surabaya — 19–23 August 2024 | No: 19391901160-28/VSGA/BLSDM.Kominfo/2024'
      ],
      id: [
        'Sertifikasi resmi MikroTik untuk memvalidasi kemampuan konfigurasi dan manajemen dasar perangkat RouterOS. ID: 2510NA7918 — 27 Oktober 2025',
        'Sertifikasi tingkat engineer dari MikroTik yang memvalidasi kemampuan routing lanjutan (OSPF, tunneling, VLAN). ID: 2511RE7510 — 28 November 2025',
        'Sertifikasi Cisco Networking Academy (ENSA) — SMK IDN. Completion Date: 30 April 2026 | Cert ID: 472a0a06-9239-4e22-b15e-8564ca48229b',
        'Sertifikasi Cisco Networking Academy (SRWE) — SMK IDN. Completion Date: 07 Maret 2026',
        'Sertifikasi Cisco Networking Academy (ITN) — SMK IDN. Completion Date: 30 Desember 2025',
        'Sertifikasi resmi Fortinet Training Institute melalui Coursera — 19 Mei 2026 | Verify ID: MHV2DLUXTV1M',
        'Sertifikasi resmi Fortinet Training Institute melalui Coursera untuk administrasi FortiGate — 18 Mei 2026 | Verify ID: DY8ZP5Y7XZQW',
        'Sertifikasi Cisco Networking Academy untuk dasar simulasi jaringan dengan Cisco Packet Tracer — 18 November 2025',
        'Sertifikasi Cisco Networking Academy untuk eksplorasi konfigurasi jaringan menggunakan Cisco Packet Tracer — 14 Januari 2026',
        'Sertifikasi keamanan jaringan dari Cisco Learning and Certifications melalui Coursera — 26 September 2025 | Verify ID: A4C8X2CUU6AX',
        'Sertifikasi pengantar Artificial Intelligence dari Google Career Certificates melalui Coursera — 19 Mei 2026 | Verify ID: G46C71KF3AYS',
        'Sertifikasi fundamental jaringan komputer dari Google melalui Coursera — 26 September 2025 | Verify ID: 31HS2XSJUGAA',
        'Sertifikasi dasar networking dari NVIDIA Training melalui Coursera — 23 September 2025 | Verify ID: 8NH1XI994XTM',
        'Sertifikat Penghargaan atas partisipasi dan kompetensi dalam IT Network Competition by ID-Networkers — Jakarta, 10 November 2026',
        'Certificate of Completion workshop EIGRP Fundamentals oleh ID-Networkers (IDN.ID) — 30 Juli 2026 | Nomor: WSIDN-757275721',
        'Sertifikat peserta webinar "Stop Ancaman Siber Sebelum Terjadi: Solusi NGFW untuk SME" oleh ID-Networkers — 30 April 2026',
        'Sertifikat Pelatihan Digital Talent Scholarship (24 JP) oleh BPSDMP Surabaya — 19–23 Agustus 2024 | No: 19391901160-28/VSGA/BLSDM.Kominfo/2024'
      ]
    },
    aboutInfoLabels: {
      en: ['Name', 'Phone', 'Age', 'Email', 'Latest Position', 'Location'],
      id: ['Nama', 'Nomor', 'Usia', 'Email', 'Posisi Terakhir', 'Domisili']
    },
    skillCardTitles: {
      en: ['Networking', 'Network Devices & Security', 'Network Monitoring & Management', 'Monitoring & Lab Tools', 'Telecommunications Infrastructure', 'Operating Systems', 'CCTV Systems'],
      id: ['Jaringan', 'Perangkat & Keamanan Jaringan', 'Monitoring & Manajemen Jaringan', 'Tools Monitoring & Lab', 'Infrastruktur Telekomunikasi', 'Sistem Operasi', 'Sistem CCTV']
    },
    projectTitles: {
      en: [
        'Fortinet Staging & Migration Project',
        'Cisco & MikroTik Network Infrastructure',
        'Mini ISP RT/RW Net',
        'Fortinet Firewall & SD-WAN Configuration',
        'OpenClaw AI Agent & Messaging Automation',
        'OM & Project Inside Plant',
        'Technical Writer — "Zero to Hero MTCNA"',
        'Technical Writer — "Beyond Your Limit (Labs CCNA)"',
        'MikroTik MTCRE Webinar Instructor',
        'Networking Seminar — Speaker at SMK Bogor',
        'NetFrayui — ISP Landing Page and Mobile E-Commerce',
        'Pesantren Management System',
        'Qurban App',
        'Network Topology Design (Multi-Area OSPF & MikroTik VLAN)',
        'Ruijie Cloud Topology Design & AI Heatmap',
        'SME Promotional Poster Design (Canva)',
        'AI Commercial Product Photography',
        'Electrical Wiring Diagram (CAD)',
        'Electrical Panel Installation',
        'Pneumatic Control System Installation Practice',
        'Basic MikroTik Configuration',
        'MikroTik Wireless CPE & Bandwidth Management',
        'MikroTik NAT Masquerade Configuration',
        'MikroTik Bridge Interface Configuration',
        'MikroTik Static Routing & Default Gateway Configuration',
        'MikroTik Firewall Filter Rules Configuration',
        'Cisco IOS CLI & Port Security Configuration (Packet Tracer)',
        'Enterprise Network Topology Superlab (Cisco Packet Tracer)'
      ],
      id: [
        'Proyek Staging & Migrasi Fortinet',
        'Infrastruktur Jaringan Cisco & MikroTik',
        'Mini ISP RT/RW Net',
        'Konfigurasi Firewall Fortinet & SD-WAN',
        'Agen AI OpenClaw & Otomasi Pesan',
        'OM & Proyek Inside Plant',
        'Penulis Teknis — "Zero to Hero MTCNA"',
        'Penulis Teknis — "Beyond Your Limit (Labs CCNA)"',
        'Instruktur Webinar MTCRE MikroTik',
        'Seminar Jaringan — Pemateri SMK Bogor',
        'NetFrayui — Landing Page ISP & Mobile E-Commerce',
        'Sistem Manajemen Pesantren',
        'Aplikasi Qurban',
        'Desain Topologi Jaringan (Multi-Area OSPF & VLAN MikroTik)',
        'Desain Topologi & AI Heatmap Ruijie Cloud',
        'Desain Poster Promosi UMKM (Canva)',
        'Fotografi Produk Komersial AI',
        'Diagram Pengawatan Listrik (CAD)',
        'Instalasi Panel Listrik',
        'Praktik Instalasi Sistem Kontrol Pneumatik',
        'Konfigurasi Dasar MikroTik',
        'MikroTik Wireless CPE & Manajemen Bandwidth',
        'Konfigurasi NAT Masquerade MikroTik',
        'Konfigurasi Bridge Interface MikroTik',
        'Konfigurasi Static Routing & Default Gateway MikroTik',
        'Konfigurasi Firewall Filter Rules MikroTik',
        'Konfigurasi Cisco IOS CLI & Port Security (Packet Tracer)',
        'Superlab Topologi Jaringan Enterprise (Cisco Packet Tracer)'
      ]
    },
    certCategory: { en: 'Certificate', id: 'Sertifikat' },
    certTitles: {
      en: [
        'MTCNA — MikroTik Certified Network Associate',
        'MTCRE — MikroTik Certified Routing Engineer',
        'CCNA: Enterprise Networking, Security, and Automation',
        'CCNA: Switching, Routing, and Wireless Essentials',
        'CCNA: Introduction to Networks',
        'Network Security Support Engineer',
        'FortiGate Administrator',
        'Getting Started with Cisco Packet Tracer',
        'Exploring Networking with Cisco Packet Tracer',
        'Network Security — Cisco',
        'Introduction to AI — Google',
        'The Bits and Bytes of Computer Networking',
        'Introduction to Networking — NVIDIA',
        'IT Network Competition — ID-Networkers',
        'Webinar: EIGRP Fundamentals (Cisco Enterprise Core)',
        'Webinar: NGFW Solutions for Small Medium Enterprise',
        'Intermediate Computer Operator — VSGA Kominfo 2024'
      ],
      id: [
        'MTCNA — MikroTik Certified Network Associate',
        'MTCRE — MikroTik Certified Routing Engineer',
        'CCNA: Enterprise Networking, Security, and Automation',
        'CCNA: Switching, Routing, and Wireless Essentials',
        'CCNA: Introduction to Networks',
        'Network Security Support Engineer',
        'FortiGate Administrator',
        'Memulai dengan Cisco Packet Tracer',
        'Eksplorasi Jaringan dengan Cisco Packet Tracer',
        'Keamanan Jaringan — Cisco',
        'Pengantar AI — Google',
        'Dasar-Dasar Jaringan Komputer (The Bits and Bytes)',
        'Pengantar Jaringan — NVIDIA',
        'Kompetisi Jaringan IT — ID-Networkers',
        'Webinar: Fundamental EIGRP (Cisco Enterprise Core)',
        'Webinar: Solusi NGFW untuk Small Medium Enterprise',
        'Operator Komputer Madya — VSGA Kominfo 2024'
      ]
    },
    resumeItems: {
      en: [
        {
          period: 'November 2026',
          position: 'Network Support Engineer',
          desc: '<strong>Fortinet Staging &amp; Migration Project</strong>',
          bullets: [
            'Supported a large-scale Fortinet migration and activation project covering more than 2,000+ sites.',
            'Performed hardware preparation, including unboxing, packaging, and device mapping.',
            'Managed hardware inventory and documentation by recording serial numbers and scanning QR codes.',
            'Conducted Fortinet device staging, including firmware updates, port configuration, and FortiManager integration.',
            'Provided remote technical guidance to Field Engineers (FE) throughout the device installation, migration, and activation processes, while coordinating with the EDP team to facilitate IP address allocation.',
            'Performed remote monitoring and connectivity verification of Fortinet devices through WAN IP addresses, including ARP table inspection using CLI (get system arp), network interface status checks, and SD-WAN and Performance SLA monitoring.',
            'Completed project closure documentation through the company’s internal application, including photographic evidence collection and IP address documentation for each site.'
          ]
        },
        {
          period: 'September 2026 – October 2026',
          position: 'Network Infrastructure Intern',
          desc: '<strong>OM &amp; Project Inside Plant</strong>',
          bullets: [
            'Supported routine server-room housekeeping activities, including rack-area cleaning and server fan and filter maintenance.',
            'Gained exposure to telecommunications infrastructure involving Huawei OLT, OTN, OSN/Metro systems, and fiber distribution components.',
            'Observed optical power measurements using an Optical Power Meter (OPM) and learned OTDR-based fiber distance and attenuation testing.',
            'Learned the fiber-optic splicing workflow, including cable preparation, cleaning, cleaving, fusion splicing, splice protection, fiber arrangement, and closure sealing.',
            'Gained exposure to main and protection fiber routes and telecommunications power systems, including ATS, gensets, rectifiers, DCDB/DCPDB, and batteries.',
            'Learned basic power-status monitoring through an internal Telegram-based monitoring workflow.'
          ]
        },
        {
          period: 'August 2024',
          position: 'Junior Computer Operator Intern',
          bullets: [
            'Performed data entry and basic database tasks to support daily operations.',
            'Prepared reports and presentations using Microsoft Word, Excel, and PowerPoint.',
            'Assisted in maintaining user-data privacy during routine digital operations.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Deployment RT/RW Net',
          bullets: [
            'Designed and deployed a small-scale RT/RW Net infrastructure using Fiber Optic as the backbone connection from the ISP to the local distribution network, serving 5 users with 5+ connected devices.',
            'Configured MikroTik RouterOS, including DHCP Server, NAT, firewall rules, and bandwidth management.',
            'Implemented network segmentation to improve network organization and security.',
            'Performed network monitoring and troubleshooting using Netwatch/The Dude to monitor connectivity and maintain network availability.',
            'Developed a landing page for network services and voucher sales.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Cisco &amp; MikroTik Network Infrastructure',
          bullets: [
            'Configured physical Cisco routers and switches to establish network connectivity between devices.',
            'Implemented OSPF routing to enable communication between interconnected network segments.',
            'Integrated MikroTik RouterOS as the internet gateway to provide internet connectivity to the network infrastructure.',
            'Configured, saved, and verified device configurations, including startup configurations, to ensure persistence after reboot.',
            'Performed connectivity testing and network troubleshooting to verify routing and infrastructure functionality.'
          ]
        },
        {
          period: 'March 2026',
          position: 'Fortinet Firewall &amp; SD-WAN Configuration',
          bullets: [
            'Performed basic FortiGate configuration, including interface IP addressing and network connectivity.',
            'Configured firewall policies to control and manage network traffic.',
            'Implemented basic SD-WAN configuration for internet connectivity and WAN management.',
            'Explored fundamental network security features and traffic management through the FortiGate firewall.'
          ]
        },
        {
          period: 'March 2026',
          position: 'AI Agent &amp; Messaging Automation',
          bullets: [
            'Developed a basic AI-powered messaging agent integrated with a messaging platform such as Telegram or WhatsApp.',
            'Implemented automated message responses using AI-based interaction.',
            'Explored the integration of AI agents with messaging platforms to support automated communication and interaction.',
            'Learned the fundamentals of AI agent workflows, messaging integrations, and automation concepts.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Network Bootcamp Instructor / Peer Trainer',
          bullets: [
            'Assisted in delivering an intensive networking bootcamp for more than 20 students, covering MikroTik routing, switching, VLANs, OSPF, firewall fundamentals, and troubleshooting.',
            'Supported hands-on troubleshooting exercises involving TCP/IP, VLANs, OSPF, tunneling, wireless networking, hotspot services, and firewall configurations.'
          ]
        },
        {
          period: 'July 2025 – Present | GPA: 3.56',
          position: 'Computer and Network Engineering',
          desc: 'Relevant Coursework: Enterprise Networking, Routing and Switching, Network Security, Server Administration, Virtualization, Network Monitoring, AI Fundamentals, TCP/IP, Wireless Networking, and MikroTik/Cisco networking.'
        },
        {
          period: 'July 2021 – May 2024 | GPA: 91.6',
          position: 'Electrical Power Installation Engineering',
          desc: 'Studied electrical panels, residential, hotel, and industrial power installations, programmable logic controllers (PLCs), electrical motors, and electrical data analysis.'
        }
      ],
      id: [
        {
          period: 'November 2026',
          position: 'Network Support Engineer',
          desc: '<strong>Proyek Staging &amp; Migrasi Fortinet</strong>',
          bullets: [
            'Mendukung proyek migrasi dan aktivasi Fortinet berskala besar yang mencakup lebih dari 2.000+ site.',
            'Melakukan persiapan perangkat keras, termasuk unboxing, pengemasan, dan pemetaan perangkat.',
            'Mengelola inventaris perangkat keras dan dokumentasi dengan mencatat nomor seri serta memindai kode QR.',
            'Melakukan staging perangkat Fortinet, termasuk pembaruan firmware, konfigurasi port, dan integrasi FortiManager.',
            'Memberikan panduan teknis jarak jauh kepada Field Engineer (FE) selama proses instalasi, migrasi, dan aktivasi perangkat, sambil berkoordinasi dengan tim EDP untuk alokasi alamat IP.',
            'Melakukan pemantauan jarak jauh dan verifikasi konektivitas perangkat Fortinet melalui alamat IP WAN, termasuk pemeriksaan tabel ARP menggunakan CLI (get system arp), pengecekan status interface jaringan, serta pemantauan SD-WAN dan Performance SLA.',
            'Menyelesaikan dokumentasi penutupan proyek melalui aplikasi internal perusahaan, termasuk pengumpulan bukti foto dan dokumentasi alamat IP untuk setiap site.'
          ]
        },
        {
          period: 'September 2026 – Oktober 2026',
          position: 'Magang Infrastruktur Jaringan',
          desc: '<strong>OM &amp; Proyek Inside Plant</strong>',
          bullets: [
            'Mendukung aktivitas pemeliharaan rutin ruang server, termasuk pembersihan area rak serta perawatan kipas dan filter server.',
            'Mendapatkan pengalaman langsung pada infrastruktur telekomunikasi yang melibatkan Huawei OLT, OTN, sistem OSN/Metro, dan komponen distribusi fiber.',
            'Mengamati pengukuran daya optik menggunakan Optical Power Meter (OPM) serta mempelajari pengujian jarak dan redaman fiber berbasis OTDR.',
            'Mempelajari alur kerja penyambungan fiber optik (splicing), mulai dari persiapan kabel, pembersihan, pemotongan (cleaving), fusion splicing, pelindung sambungan, penataan fiber, hingga penutupan closure.',
            'Mendapatkan pemahaman tentang jalur fiber utama dan proteksi serta sistem kelistrikan telekomunikasi, termasuk ATS, genset, rectifier, DCDB/DCPDB, dan baterai.',
            'Mempelajari pemantauan status daya dasar melalui alur kerja monitoring internal berbasis Telegram.'
          ]
        },
        {
          period: 'Agustus 2024',
          position: 'Magang Operator Komputer Junior',
          bullets: [
            'Melakukan entri data dan tugas basis data dasar untuk mendukung operasional harian.',
            'Menyiapkan laporan dan presentasi menggunakan Microsoft Word, Excel, dan PowerPoint.',
            'Membantu menjaga privasi data pengguna selama operasional digital rutin.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Implementasi RT/RW Net',
          bullets: [
            'Merancang dan mengimplementasikan infrastruktur RT/RW Net skala kecil menggunakan Fiber Optik sebagai koneksi backbone dari ISP ke jaringan distribusi lokal, melayani 5 pengguna dengan 5+ perangkat terhubung.',
            'Mengonfigurasi MikroTik RouterOS, termasuk DHCP Server, NAT, aturan firewall, dan manajemen bandwidth.',
            'Menerapkan segmentasi jaringan untuk meningkatkan kerapian dan keamanan jaringan.',
            'Melakukan pemantauan dan troubleshooting jaringan menggunakan Netwatch/The Dude untuk memantau konektivitas dan menjaga ketersediaan jaringan.',
            'Mengembangkan halaman landing page untuk layanan jaringan dan penjualan voucher.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Infrastruktur Jaringan Cisco &amp; MikroTik',
          bullets: [
            'Mengonfigurasi router dan switch Cisco fisik untuk membangun konektivitas jaringan antarperangkat.',
            'Menerapkan routing OSPF agar segmen-segmen jaringan yang saling terhubung dapat berkomunikasi.',
            'Mengintegrasikan MikroTik RouterOS sebagai gateway internet untuk menyediakan akses internet ke infrastruktur jaringan.',
            'Mengonfigurasi, menyimpan, dan memverifikasi konfigurasi perangkat, termasuk startup configuration, agar tetap tersimpan setelah reboot.',
            'Melakukan pengujian konektivitas dan troubleshooting jaringan untuk memastikan fungsi routing dan infrastruktur berjalan baik.'
          ]
        },
        {
          period: 'Maret 2026',
          position: 'Konfigurasi Firewall Fortinet &amp; SD-WAN',
          bullets: [
            'Melakukan konfigurasi dasar FortiGate, termasuk pengalamatan IP interface dan konektivitas jaringan.',
            'Mengonfigurasi kebijakan firewall untuk mengontrol dan mengelola lalu lintas jaringan.',
            'Menerapkan konfigurasi dasar SD-WAN untuk konektivitas internet dan manajemen WAN.',
            'Mempelajari fitur keamanan jaringan dasar dan manajemen lalu lintas melalui firewall FortiGate.'
          ]
        },
        {
          period: 'Maret 2026',
          position: 'Agen AI &amp; Otomasi Pesan',
          bullets: [
            'Mengembangkan agen pesan berbasis AI yang terintegrasi dengan platform perpesanan seperti Telegram atau WhatsApp.',
            'Menerapkan respons pesan otomatis menggunakan interaksi berbasis AI.',
            'Mengeksplorasi integrasi agen AI dengan platform perpesanan untuk mendukung komunikasi dan interaksi otomatis.',
            'Mempelajari dasar-dasar alur kerja agen AI, integrasi pesan, dan konsep otomasi.'
          ]
        },
        {
          period: 'November 2025',
          position: 'Instruktur Bootcamp Jaringan / Peer Trainer',
          bullets: [
            'Membantu menyampaikan bootcamp jaringan intensif untuk lebih dari 20 mahasiswa, mencakup routing MikroTik, switching, VLAN, OSPF, dasar firewall, dan troubleshooting.',
            'Mendampingi latihan troubleshooting langsung yang melibatkan TCP/IP, VLAN, OSPF, tunneling, jaringan nirkabel, layanan hotspot, dan konfigurasi firewall.'
          ]
        },
        {
          period: 'Juli 2025 – Sekarang | IPK: 3,56',
          position: 'Teknik Komputer dan Jaringan',
          desc: 'Mata Kuliah Relevan: Jaringan Enterprise, Routing dan Switching, Keamanan Jaringan, Administrasi Server, Virtualisasi, Monitoring Jaringan, Dasar AI, TCP/IP, Jaringan Nirkabel, serta jaringan MikroTik/Cisco.'
        },
        {
          period: 'Juli 2021 – Mei 2024 | Nilai: 91,6',
          position: 'Teknik Instalasi Tenaga Listrik',
          desc: 'Mempelajari panel listrik, instalasi tenaga listrik residensial, hotel, dan industri, programmable logic controllers (PLC), motor listrik, serta analisis data kelistrikan.'
        }
      ]
    },
    contactCategory: { en: 'Contact', id: 'Kontak' },
    contactLocation: { en: 'Sidoarjo, East Java', id: 'Sidoarjo, Jawa Timur' },
    linkedInProfile: { en: 'LinkedIn Profile', id: 'Profil LinkedIn' },
    detailBack: { en: 'Back', id: 'Kembali' },
    cvBack: { en: 'Back', id: 'Kembali' },
    cvDownload: { en: 'Download PDF', id: 'Unduh PDF' }
  };

  function applyTranslations(lang) {
    // NAV
    const navLinks = document.querySelectorAll('#navmenu > ul > li > a');
    TRANSLATIONS.nav[lang].forEach((text, i) => { if (navLinks[i]) navLinks[i].textContent = text; });

    // HERO
    const heroH2 = document.querySelector('#hero h2');
    if (heroH2) heroH2.textContent = TRANSLATIONS.heroHeading[lang];
    const heroP = document.querySelector('#hero .lead');
    if (heroP) heroP.textContent = TRANSLATIONS.heroDesc[lang];
    const heroBtns = document.querySelectorAll('#hero .cta-buttons .btn');
    if (heroBtns[0]) heroBtns[0].textContent = TRANSLATIONS.heroBtn1[lang];
    if (heroBtns[1]) heroBtns[1].textContent = TRANSLATIONS.heroBtn2[lang];
    const statLabels = document.querySelectorAll('#hero .stat-label');
    if (statLabels[0]) statLabels[0].textContent = TRANSLATIONS.heroStat1Label[lang];
    if (statLabels[1]) statLabels[1].textContent = TRANSLATIONS.heroStat2Label[lang];
    if (statLabels[2]) statLabels[2].textContent = TRANSLATIONS.heroStat3Label[lang];

    // ABOUT
    const aboutSec = document.querySelector('#about');
    if (aboutSec) {
      const aboutH2 = aboutSec.querySelector('.section-title h2');
      if (aboutH2) aboutH2.textContent = TRANSLATIONS.aboutTitle[lang];
      const aboutP = aboutSec.querySelector('.section-title > p');
      if (aboutP) aboutP.innerHTML = TRANSLATIONS.aboutDesc[lang];
      const subtitle = aboutSec.querySelector('.subtitle');
      if (subtitle) subtitle.textContent = TRANSLATIONS.aboutSubtitle[lang];
      const infoLabels = aboutSec.querySelectorAll('.personal-info .label');
      TRANSLATIONS.aboutInfoLabels[lang].forEach((text, i) => { if (infoLabels[i]) infoLabels[i].textContent = text; });
      const infoValues = aboutSec.querySelectorAll('.personal-info .value');
      if (infoValues[2]) infoValues[2].textContent = lang === 'id' ? '21 Tahun' : '21 Years Old';
      if (infoValues[5]) infoValues[5].textContent = lang === 'id' ? 'Sidoarjo, Jawa Timur' : 'Sidoarjo, East Java';
    }

    // SKILLS
    const skillsSec = document.querySelector('#skills');
    if (skillsSec) {
      const h2 = skillsSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.skillsTitle[lang];
      const p = skillsSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.skillsDesc[lang];
      const skillTitles = skillsSec.querySelectorAll('.skill-card-v2 h4');
      TRANSLATIONS.skillCardTitles[lang].forEach((text, i) => { if (skillTitles[i]) skillTitles[i].textContent = text; });
    }

    // TOOLS
    const toolsSec = document.querySelector('#tools');
    if (toolsSec) {
      const h2 = toolsSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.toolsTitle[lang];
      const p = toolsSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.toolsDesc[lang];
    }

    // RESUME
    const resumeSec = document.querySelector('#resume');
    if (resumeSec) {
      const h2 = resumeSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.resumeTitle[lang];
      const p = resumeSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.resumeDesc[lang];
      const blocks = resumeSec.querySelectorAll('.resume-block');
      const blockKeys = [
        { title: 'resumeWork', desc: 'resumeWorkDesc' },
        { title: 'resumeProjects', desc: 'resumeProjectsDesc' },
        { title: 'resumeOther', desc: 'resumeOtherDesc' },
        { title: 'resumeEdu', desc: 'resumeEduDesc' }
      ];
      blocks.forEach((block, i) => {
        if (blockKeys[i]) {
          const bh2 = block.querySelector('h2');
          const bp = block.querySelector('.lead');
          if (bh2) bh2.textContent = TRANSLATIONS[blockKeys[i].title][lang];
          if (bp) bp.textContent = TRANSLATIONS[blockKeys[i].desc][lang];
        }
      });
      const timelineItems = resumeSec.querySelectorAll('.timeline-item');
      timelineItems.forEach((item, i) => {
        const data = TRANSLATIONS.resumeItems[lang][i];
        if (!data) return;
        const periodEl = item.querySelector('.period');
        const posEl = item.querySelector('.position');
        const descEl = item.querySelector('.description');
        const lis = item.querySelectorAll('ul li');
        if (periodEl && data.period) periodEl.textContent = data.period;
        if (posEl && data.position) posEl.innerHTML = data.position;
        if (descEl && data.desc) descEl.innerHTML = data.desc;
        if (data.bullets) {
          lis.forEach((li, j) => {
            if (data.bullets[j]) li.textContent = data.bullets[j];
          });
        }
      });
    }

    // PROJECTS SECTION
    const projSec = document.querySelector('#projects');
    if (projSec) {
      const h2 = projSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.projectsTitle[lang];
      const p = projSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.projectsDesc[lang];
      const toggleBtn = document.getElementById('toggle-projects-btn');
      if (toggleBtn) {
        const btnText = toggleBtn.querySelector('.btn-text');
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        const labels = getToggleLabels('toggle-projects-btn');
        const count = document.getElementById('extra-projects')?.querySelectorAll('.portfolio-item').length || 0;
        if (btnText) btnText.textContent = expanded ? labels.hide : `${labels.show} (${count})`;
      }
      const projCards = projSec.querySelectorAll('.portfolio-card');
      projCards.forEach((card, i) => {
        const cat = card.querySelector('.portfolio-content .category');
        const h3 = card.querySelector('.portfolio-content h3');
        const desc = card.querySelector('.portfolio-content p');
        if (cat && TRANSLATIONS.projectCategories[lang][i]) cat.textContent = TRANSLATIONS.projectCategories[lang][i];
        if (h3 && TRANSLATIONS.projectTitles[lang][i]) h3.textContent = TRANSLATIONS.projectTitles[lang][i];
        if (desc && TRANSLATIONS.projectDescs[lang][i]) desc.textContent = TRANSLATIONS.projectDescs[lang][i];
      });
    }

    // CERTIFICATE SECTION
    const certSec = document.querySelector('#portfolio');
    if (certSec) {
      const h2 = certSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.certTitle[lang];
      const p = certSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.certDesc[lang];
      const toggleBtn = document.getElementById('toggle-certs-btn');
      if (toggleBtn) {
        const btnText = toggleBtn.querySelector('.btn-text');
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        const labels = getToggleLabels('toggle-certs-btn');
        const count = document.getElementById('extra-certs')?.querySelectorAll('.portfolio-item').length || 0;
        if (btnText) btnText.textContent = expanded ? labels.hide : `${labels.show} (${count})`;
      }
      const certCards = certSec.querySelectorAll('.portfolio-card');
      certCards.forEach((card, i) => {
        const cat = card.querySelector('.portfolio-content .category');
        const h3 = card.querySelector('.portfolio-content h3');
        const desc = card.querySelector('.portfolio-content p');
        if (cat) cat.textContent = TRANSLATIONS.certCategory[lang];
        if (h3 && TRANSLATIONS.certTitles[lang][i]) h3.textContent = TRANSLATIONS.certTitles[lang][i];
        if (desc && TRANSLATIONS.certDescs[lang][i]) desc.textContent = TRANSLATIONS.certDescs[lang][i];
      });
    }

    // FAQ
    const faqSec = document.querySelector('#faq');
    if (faqSec) {
      const h2 = faqSec.querySelector('.section-title h2');
      if (h2) h2.textContent = TRANSLATIONS.faqTitle[lang];
      const p = faqSec.querySelector('.section-title p');
      if (p) p.textContent = TRANSLATIONS.faqDesc[lang];
      const items = faqSec.querySelectorAll('.faq-item');
      const faqData = [
        { q: 'faqQ1', a: 'faqA1' },
        { q: 'faqQ2', a: 'faqA2' },
        { q: 'faqQ3', a: 'faqA3' }
      ];
      items.forEach((item, i) => {
        if (faqData[i]) {
          const qEl = item.querySelector('h3');
          const aEl = item.querySelector('.faq-content p');
          if (qEl) qEl.textContent = TRANSLATIONS[faqData[i].q][lang];
          if (aEl) aEl.textContent = TRANSLATIONS[faqData[i].a][lang];
        }
      });
    }

    // CONTACT
    const contactSec = document.querySelector('#contact');
    if (contactSec) {
      const catEl = contactSec.querySelector('.section-category');
      if (catEl) catEl.textContent = TRANSLATIONS.contactCategory[lang];
      const heading = contactSec.querySelector('.display-5');
      if (heading) heading.textContent = TRANSLATIONS.contactHeading[lang];
      const desc = contactSec.querySelector('.lead');
      if (desc) desc.textContent = TRANSLATIONS.contactDesc[lang];
      const infoSpans = contactSec.querySelectorAll('.contact-info .info-item span');
      if (infoSpans[2]) infoSpans[2].textContent = TRANSLATIONS.contactLocation[lang];
      const formTitle = contactSec.querySelector('.card-body h4');
      if (formTitle) formTitle.textContent = TRANSLATIONS.contactFormTitle[lang];
      const inputs = contactSec.querySelectorAll('input.form-control');
      if (inputs[0]) inputs[0].placeholder = TRANSLATIONS.contactFormName[lang];
      if (inputs[1]) inputs[1].placeholder = TRANSLATIONS.contactFormEmail[lang];
      if (inputs[2]) inputs[2].placeholder = TRANSLATIONS.contactFormSubject[lang];
      const textarea = contactSec.querySelector('textarea');
      if (textarea) textarea.placeholder = TRANSLATIONS.contactFormMessage[lang];
      const submitBtn = contactSec.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = TRANSLATIONS.contactFormBtn[lang];
      const loading = contactSec.querySelector('.loading');
      if (loading) loading.textContent = TRANSLATIONS.contactFormLoading[lang];
      const sent = contactSec.querySelector('.sent-message');
      if (sent) sent.textContent = TRANSLATIONS.contactFormSent[lang];
      // LinkedIn & CV links
      const mapLinks = contactSec.querySelectorAll('.map-link');
      mapLinks.forEach(link => {
        const arrow = link.querySelector('i');
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes('openCvOverlay')) {
          link.textContent = TRANSLATIONS.cvLink[lang] + ' ';
          if (arrow) link.appendChild(arrow);
        } else if (link.href && link.href.includes('linkedin.com')) {
          link.textContent = TRANSLATIONS.linkedInProfile[lang] + ' ';
          if (arrow) link.appendChild(arrow);
        }
      });
    }

    // OVERLAYS (Detail & CV)
    const detailBackBtn = document.querySelector('#detail-overlay .detail-back-btn');
    if (detailBackBtn) {
      const icon = detailBackBtn.querySelector('i');
      detailBackBtn.textContent = ' ' + TRANSLATIONS.detailBack[lang];
      if (icon) detailBackBtn.prepend(icon);
    }
    const cvBackBtn = document.querySelector('#cv-overlay .detail-back-btn');
    if (cvBackBtn) {
      const icon = cvBackBtn.querySelector('i');
      cvBackBtn.textContent = ' ' + TRANSLATIONS.cvBack[lang];
      if (icon) cvBackBtn.prepend(icon);
    }
    const cvDownloadBtn = document.querySelector('#cv-overlay .cv-download-btn');
    if (cvDownloadBtn) {
      const icon = cvDownloadBtn.querySelector('i');
      cvDownloadBtn.textContent = ' ' + TRANSLATIONS.cvDownload[lang];
      if (icon) cvDownloadBtn.prepend(icon);
    }
  }

  // Language toggle button
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function() {
      currentLang = currentLang === 'en' ? 'id' : 'en';
      const label = langBtn.querySelector('.lang-label');
      langBtn.classList.add('active');
      if (label) {
        label.textContent = currentLang === 'id' ? 'ID' : 'IN';
      }
      applyTranslations(currentLang);
    });
  }

  // Apply default English translations on initial load
  applyTranslations('en');

  // ============================================================
  // Dark / Light Mode Toggle (Header Left)
  // ============================================================
  const themeBtn = document.getElementById('theme-toggle');
  function setTheme(mode) {
    const isDark = mode === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    if (themeBtn) {
      const icon = themeBtn.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
      }
      themeBtn.setAttribute('aria-pressed', String(isDark));
    }
    try {
      localStorage.setItem('portfolio-theme', mode);
    } catch (e) {}
  }

  try {
    if (localStorage.getItem('portfolio-theme') === 'dark') {
      setTheme('dark');
    }
  } catch (e) {}

  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      const nextMode = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
      setTheme(nextMode);
    });
  }

})();