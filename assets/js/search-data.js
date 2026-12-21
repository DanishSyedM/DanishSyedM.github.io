// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "Papers, their materials, and the story behind each one",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
      
        title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
      section: "Posts",
      handler: () => {
        
          window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
        
      },
    },{id: "post-displaying-external-posts-on-your-al-folio-blog",
      
        title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
        
      },
    },{id: "news-the-following-paper-is-now-accepted-at-international-conference-on-machine-learning-icml-2024-h5-index-268-wiser-weak-supervision-and-supervised-representation-learning-to-improve-drug-response-prediction-in-cancer",
          title: 'The following paper is now accepted at International Conference on Machine Learning (ICML)...',
          description: "",
          section: "News",},{id: "news-paper-titled-histographcoarse-strategizing-graph-coarsening-techniques-for-efficient-analysis-of-gigapixel-histopathological-images-accepted-at-6th-workshop-on-graphs-in-biomedical-image-analysis-at-miccai-2024",
          title: 'Paper titled HistoGraphCoarse: Strategizing Graph Coarsening Techniques for Efficient Analysis of Gigapixel Histopathological...',
          description: "",
          section: "News",},{id: "news-proud-to-share-that-my-team-buffjezos-secured-an-all-india-rank-of-3-in-the-amazon-ml-challenge-2024-competing-against-75-000-participants",
          title: 'Proud to share that my team, BuffJezos, secured an All India Rank of...',
          description: "",
          section: "News",},{id: "news-serving-as-a-reviewer-for-eai-bodynets-2024",
          title: 'Serving as a reviewer for EAI Bodynets 2024',
          description: "",
          section: "News",},{id: "news-the-following-paper-is-now-accepted-at-ieee-transactions-on-network-science-and-engineering-if-6-7-a-unified-α-η-κ-μ-fading-model-based-real-time-localization-on-iot-edge-devices",
          title: 'The following paper is now accepted at IEEE Transactions on Network Science and...',
          description: "",
          section: "News",},{id: "news-paper-titled-quantum-convolutional-neural-networks-based-human-activity-recognition-using-csi-accepted-at-international-conference-on-communication-systems-amp-amp-networks-comsnets-2025",
          title: 'Paper titled Quantum Convolutional Neural Networks based Human Activity Recognition using CSI accepted...',
          description: "",
          section: "News",},{id: "news-excited-to-share-that-i-will-be-presenting-my-poster-on-quantum-convolutional-neural-networks-based-human-activity-recognition-using-csi-at-comsnets-2025-looking-forward-to-engaging-discussions-and-connecting-with-fellow-researchers",
          title: 'Excited to share that I will be presenting my poster on Quantum Convolutional...',
          description: "",
          section: "News",},{id: "news-joined-the-vision-and-ai-lab-val-at-iisc-under-prof-r-venkatesh-babu-as-a-graduate-research-student-mtech-by-research-in-the-department-of-computational-and-data-sciences",
          title: 'Joined the Vision and AI Lab (VAL) at IISc under Prof. R. Venkatesh...',
          description: "",
          section: "News",},{id: "news-awarded-the-qualcomm-innovation-fellowship-qif-2026-one-of-only-16-awardees-nationwide",
          title: 'Awarded the Qualcomm Innovation Fellowship (QIF) 2026, one of only 16 awardees nationwide...',
          description: "",
          section: "News",},{id: "news-our-paper-f-flexible-feed-forward-models-for-scene-reconstruction-has-been-accepted-at-3dv-2027",
          title: 'Our paper F³: Flexible Feed-Forward Models for Scene Reconstruction has been accepted at...',
          description: "",
          section: "News",},{id: "papers-f",
          title: 'F³',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/f3/";
            },},{id: "papers-real-time-localization-on-iot-edge-devices",
          title: 'Real-time localization on IoT edge devices',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/localization/";
            },},{id: "papers-wiser",
          title: 'WISER',
          description: "",
          section: "Papers",handler: () => {
              window.location.href = "/papers/wiser/";
            },},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%79%65%64%64%61%6E%69%73%68@%69%69%73%63.%61%63.%69%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/DanishSyedM", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/syed-danish-1769489a", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0001-6644-8858", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=HGLN4G0AAAAJ&hl", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
