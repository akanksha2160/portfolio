export const PERSONAL_INFO = {
  name: 'Kumari Akanksha',
  firstName: 'Akanksha',
  title: 'Deep learning for microscopy & biomedical imaging',
  location: 'Tainan, Taiwan',
  email: 'kakankshatk.7@gmail.com',
  github: 'https://github.com/akanksha2160',
  linkedin: 'https://www.linkedin.com/in/kumari-akanksha2160',
  googleScholar: 'https://scholar.google.com/citations?hl=en&user=yNmEP2kAAAAJ',
}

export const HIGHLIGHTS = [
  { value: '3', label: 'papers & talks', note: 'incl. IEEE CBMS 2026' },
  { value: '4.25', label: 'GPA / 4.30', note: 'M.S., NCKU' },
  { value: '4', label: 'fellowships & scholarships', note: 'Taiwan & India' },
  { value: '6k+', label: 'microscopy images analysed', note: 'across 3 research projects' },
]

export const CURRENTLY = [
  { label: 'Researching', text: 'cancer spheroid invasion tracking with SAM 2.1 & SegFormer' },
  { label: 'Building', text: 'a camera-guided lab automation system (physical AI)' },
  { label: 'Leading', text: 'the Indian Students Association at NCKU (100+ members)' },
  { label: 'Teaching', text: 'Dynamics as a TA, Dept. of Biomedical Engineering' },
]

export const EDUCATION = [
  {
    school: 'National Cheng Kung University (NCKU)',
    location: 'Tainan, Taiwan',
    degree: 'M.S. in Biomedical Engineering',
    gpa: '4.25 / 4.30',
    startDate: 'Feb 2025',
    endDate: 'Jan 2027 (expected)',
  },
  {
    school: 'Delhi Skill and Entrepreneurship University (DSEU)',
    location: 'Delhi, India',
    degree: 'B.Sc. in Data Analytics',
    gpa: '8.89 / 10.00',
    startDate: '2021',
    endDate: '2024',
  },
]

export const EXPERIENCE = [
  {
    title: 'Graduate Research Assistant',
    organization: 'Integrated MechanoBioSystems Lab, NCKU',
    location: 'Tainan, Taiwan',
    advisor: 'Prof. Ting-Yuan Tu',
    startDate: 'Feb 2025',
    endDate: 'Present',
    bullets: [
      {
        title: 'Early prediction of cardiac spheroid differentiation quality',
        description:
          'Built an early outcome-prediction framework from 2,831 longitudinal bright-field images across three stem-cell lines. Benchmarked five CNN and transformer models on spheroid-disjoint splits; Swin-Tiny reached 83.5% accuracy and 0.9077 AUC. Used Grad-CAM to catch background shortcut learning and redesigned preprocessing around the spheroid.',
        metrics: ['83.5% accuracy', 'AUC 0.9077', 'Swin-Tiny'],
      },
      {
        title: '3D cancer spheroid invasion: segmentation & tracking (ongoing)',
        description:
          'Segmentation and identity-tracking framework built on SAM 2.1, SegFormer-B3 and CellposeSAM. Fine-tuned SAM 2 lifted held-out Dice from 0.728 to 0.825; lineage rules recovered 82 of 106 protrusion-to-cell transitions. Leave-one-cluster-out evaluation with automated leakage controls.',
        metrics: ['Dice 0.728 → 0.825', 'HOTA 0.424', '77.4% transitions recovered'],
      },
      {
        title: 'Automated quality assessment of NK-cell differentiation',
        description:
          '2,001 microscopy images across 17 biological batches. Benchmarked six classical-ML and deep models with batch-grouped cross-validation; ResNet18 achieved 96.25% ± 1.73% accuracy and 0.9895 AUC. First-author paper at IEEE CBMS 2026.',
        metrics: ['96.25% accuracy', 'AUC 0.9895', 'IEEE CBMS 2026'],
      },
      {
        title: 'Laboratory automation & physical AI (ongoing)',
        description:
          'Camera-guided microsample handling with computer vision and closed-loop feedback for automated monitoring, anomaly detection and error recovery.',
        metrics: [],
      },
    ],
  },
  {
    title: 'TEEP Research Intern',
    organization: 'Integrated MechanoBioSystems Lab, NCKU',
    location: 'Tainan, Taiwan',
    advisor: 'Prof. Ting-Yuan Tu',
    startDate: 'May 2024',
    endDate: 'Oct 2024',
    bullets: [
      {
        title: 'Early cardiac organoid beating prediction',
        description:
          'Predicted cardiac organoid beating from longitudinal microscopy with sequential deep-learning models, handling class imbalance through temporal augmentation and transfer learning. Presented as an oral talk at the TSBME & TSB Joint Conference 2024.',
        metrics: ['Oral presentation'],
      },
    ],
  },
  {
    title: 'IIPP Research Intern (IIPP Fellow)',
    organization: 'Advanced Semiconductor Technologies & Devices Lab, NYCU',
    location: 'Hsinchu, Taiwan',
    advisor: 'Prof. Ray-Hua Horng',
    startDate: 'Jan 2024',
    endDate: 'Mar 2024',
    bullets: [
      {
        title: 'Feature selection & regression for semiconductor metrics',
        description:
          'Automated preprocessing, EDA and recursive feature selection to find the fabrication parameters that matter, then tuned regression models to predict FWHM.',
        metrics: ['R² = 0.80', 'MAE 0.2416'],
      },
    ],
  },
]

export const PUBLICATIONS = [
  {
    authors: 'Kumari Akanksha, Y.-F. Su, H.-W. Zhang, Y.-T. Liu, L. K. D. Bharali, C.-J. Yen, T.-Y. Tu',
    title: 'Deep Learning for Automated Quality Assessment of NK Cell Differentiation in iPSC Cultures',
    venue: 'IEEE International Symposium on Computer-Based Medical Systems (CBMS), CORE-B',
    status: 'Accepted',
    detail: 'Short paper with proceedings · oral presentation',
    role: 'First author',
    year: 2026,
  },
  {
    authors: 'C.-Y. Huang, Y.-H. Fang, Kumari Akanksha, Y.-W. Liu, T.-Y. Tu',
    title: 'Early Prediction of hiPSC-Derived Cardiac Spheroid Differentiation Quality Using an Interpretable Deep Learning Framework',
    venue: 'Biofabrication',
    status: 'Under review',
    detail: 'Journal manuscript',
    role: 'Co-author',
    year: 2026,
  },
  {
    authors: 'Kumari Akanksha, R. H. Barde, et al.',
    title: 'Predictive Modeling of Beating Behavior in Day 9 and Day 11 Heart Organoids: A Deep Learning Approach to Morphological Determinants',
    venue: 'TSBME & TSB Joint Conference',
    status: 'Presented',
    detail: 'Extended abstract · oral presentation',
    role: 'First author',
    year: 2024,
  },
]

export type Project = {
  slug: string
  title: string
  plain: string
  shortDescription: string
  technologies: string[]
  keyMetrics: Record<string, string>
  overview: string
  methodology: string
  dataset: string
  results: string
  status: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'cancer-spheroid-invasion-tracking',
    title: 'Tracking Cancer Cells as They Invade in 3D',
    plain: 'Following individual cancer cells frame by frame as they break away from a tumour-like cluster.',
    shortDescription:
      'Segmentation and identity tracking for 3D cancer spheroid invasion with SAM 2.1, SegFormer-B3 and CellposeSAM.',
    technologies: ['PyTorch', 'SAM 2.1', 'SegFormer-B3', 'CellposeSAM', 'Multi-object tracking'],
    keyMetrics: {
      'Held-out Dice (fine-tuned SAM 2)': '0.825',
      'Protrusion → cell transitions': '82 / 106',
      'Tracking (HOTA / IDF1)': '0.424 / 0.492',
    },
    overview:
      'Cancer cells leave a 3D spheroid by first pushing out protrusions, then detaching as single cells. To measure this, every cell and protrusion has to be segmented and followed across time, even as they deform, overlap and change shape. I am building a segmentation and temporal identity-tracking framework that does this on confocal and DIC microscopy.',
    methodology:
      'Segmentation combines SAM 2.1, SegFormer-B3 and CellposeSAM; SAM 2 was fine-tuned for confocal microscopy. I wrote biologically informed annotation criteria and lineage-association rules across four object classes. Evaluation uses leave-one-cluster-out splits, automated data-leakage controls and frozen model selection so the benchmark holds up on unseen biological samples.',
    dataset:
      'Over 900 annotated confocal frames and 1,118 curated DIC frames across 10 spheroid clusters, supporting analysis of trajectories, migration speed, protrusion length and invasion area.',
    results:
      'Fine-tuning raised held-out Dice from 0.728 (zero-shot SAM 2) to 0.825. An earlier tracking configuration reached HOTA 0.424, AssA 0.503 and IDF1 0.492 across six held-out clusters, and the updated lineage evaluation recovered 82 of 106 annotated protrusion-to-cell transitions (77.4%).',
    status: 'Ongoing',
  },
  {
    slug: 'nk-cell-differentiation-quality',
    title: 'Checking Stem-Cell Cultures Without Destroying Them',
    plain: 'Telling whether NK-cell differentiation is going well from a plain microscope photo, no staining needed.',
    shortDescription:
      'Automated, interpretable quality assessment of NK-cell differentiation in iPSC cultures from Day-10 images.',
    technologies: ['PyTorch', 'ResNet18', 'Grad-CAM', 'Grouped cross-validation', 'scikit-learn'],
    keyMetrics: {
      Accuracy: '96.25% ± 1.73%',
      AUC: '0.9895',
      Venue: 'IEEE CBMS 2026',
    },
    overview:
      'Checking whether stem cells are differentiating properly usually means destructive assays. I built a framework that assesses NK-cell differentiation quality from Day-10 microscopy images, so cultures can be screened without being sacrificed.',
    methodology:
      'Spheroid-centred preprocessing and imbalance-aware augmentation feed six benchmarked models, from classical ML to deep CNNs, evaluated with biological-batch-grouped cross-validation. Grad-CAM and feature visualisation check that predictions rely on real morphology rather than acquisition artefacts.',
    dataset: '2,001 microscopy images from 17 independent biological batches.',
    results:
      'ResNet18 achieved 96.25% ± 1.73% accuracy and 0.9895 ± 0.0089 AUC. Published as a first-author short paper with an oral presentation at IEEE CBMS 2026.',
    status: 'Published · IEEE CBMS 2026',
  },
  {
    slug: 'cardiac-spheroid-early-prediction',
    title: 'Predicting Heart-Cell Quality Before They Beat',
    plain: 'Spotting which lab-grown heart spheroids will turn out well, days before they start beating.',
    shortDescription:
      'Early prediction of hiPSC-derived cardiac spheroid differentiation quality with CNNs and vision transformers.',
    technologies: ['Swin Transformer', 'CNNs', 'Grad-CAM', 'Longitudinal imaging', 'Flow cytometry'],
    keyMetrics: {
      Accuracy: '83.5%',
      AUC: '0.9077',
      Images: '2,831 across 3 cell lines',
    },
    overview:
      'Cardiac spheroids grown from stem cells only show whether they differentiated well once they start beating. This framework predicts quality from early bright-field images (Days 3–7), giving a non-destructive early read-out.',
    methodology:
      'Five CNN and transformer architectures benchmarked on temporal sequences with spheroid-disjoint splits. Grad-CAM revealed background shortcut learning, which led to a spheroid-centred preprocessing redesign that generalised better to unseen samples. Labels were checked against three cardiac flow-cytometry markers (cTnT, MLC2a, MLC2v).',
    dataset: '2,831 longitudinal bright-field images from three stem-cell lines; balanced held-out test set of 200 images.',
    results:
      'Swin-Tiny reached 83.5% accuracy and 0.9077 AUC on the held-out set. Manuscript under review at Biofabrication.',
    status: 'Under review · Biofabrication',
  },
  {
    slug: 'smart-badminton-racket',
    title: 'A Badminton Racket That Knows Your Stroke',
    plain: 'A sensor on the racket recognises which shot you just played and shows it live on your phone.',
    shortDescription:
      'IMU time-series modelling and real-time on-device inference for five badminton stroke types.',
    technologies: ['TensorFlow Lite', '2D CNN', 'IMU @ 200 Hz', 'BLE', 'Flutter'],
    keyMetrics: {
      'Accuracy (203 held-out strokes)': '100%',
      'Stroke types': '5',
      Streaming: '200 Hz over BLE',
    },
    overview:
      'An end-to-end system that classifies badminton strokes from a six-axis IMU on the racket and streams results to a phone in real time. A side project that combines my love of badminton with time-series ML.',
    methodology:
      'A 2D CNN trained on multichannel temporal signals with a leave-session-out protocol, converted to TensorFlow Lite for on-device inference, with BLE telemetry to a custom Flutter app.',
    dataset: 'Six-axis IMU signals sampled at 200 Hz, covering five stroke types.',
    results: '100% accuracy on an internal held-out test set of 203 strokes, with live 200 Hz streaming and mobile visualisation.',
    status: 'Side project',
  },
]

export const SKILLS = [
  {
    category: 'Languages & frameworks',
    items: ['Python', 'PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'NumPy', 'Pandas', 'OpenCV'],
  },
  {
    category: 'Machine learning',
    items: ['CNNs', 'Vision Transformers', 'Transfer learning', 'Representation learning', 'Classification & regression', 'Feature selection', 'Hyperparameter optimisation'],
  },
  {
    category: 'Biomedical & signal data',
    items: ['Biomedical image analysis', 'Image segmentation', 'Multi-cell tracking', 'Longitudinal modelling', 'Time-series analysis', 'IMU signal processing'],
  },
  {
    category: 'Trustworthy evaluation',
    items: ['Grad-CAM', 'Group-aware CV', 'Leave-one-cluster-out', 'Leakage prevention', 'Independent holdout', 'ROC-AUC', 'Dice'],
  },
  {
    category: 'Tools',
    items: ['Git', 'Docker', 'Jupyter', 'Matplotlib', 'SQL', 'TensorFlow Lite', 'BLE'],
  },
]

export const AWARDS = [
  { title: 'Distinguished Scholarship', organization: 'NCKU', year: '2025 – 2026', description: 'For academic excellence and research achievement' },
  { title: 'TEEP Research Fellowship', organization: 'Ministry of Education, Taiwan', year: '2024', description: 'NTD 90,000' },
  { title: 'IIPP International Research Fellowship', organization: 'NYCU', year: '2024', description: 'NTD 90,000 · selected from 300 applicants' },
  { title: 'Merit-cum-Means Scholarship', organization: 'Government of Delhi (DSEU)', year: '2021 – 2024', description: 'Undergraduate merit scholarship' },
]

export const LEADERSHIP = [
  { role: 'President', organization: 'Indian Students Association (INSA), NCKU', period: 'Jul 2025 – Aug 2026', description: 'Led a 100+ member student body and co-organised campus-wide events with the Office of International Affairs.' },
  { role: 'Teaching Assistant, Dynamics', organization: 'Dept. of Biomedical Engineering, NCKU', period: 'Mar 2026 – Jun 2026', description: 'Graded homework and problem sets for an undergraduate engineering course.' },
]

export const LANGUAGES = ['English (fluent)', 'Hindi (native)', 'Mandarin Chinese (basic)']

export const INTERESTS = ['Badminton', 'Hiking', 'Photography', 'Music', 'Reading']

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''
export const CV_URL = `${BASE_PATH}/cv.pdf`
