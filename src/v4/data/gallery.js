// Photos and videos from NZII events, grouped by event, newest first. The Gallery page and the "Photos in the
// gallery" links on News & Events read this list. `news` is the event's News & Events entry (the gallery link
// opens the first event that names it). Photos from NZII's shared folder (Dec 2026) live in
// /assets/photos/gallery/<event>/: <name>.jpg (up to 1600 px) and <name>-sm.jpg (600 px). Photos marked
// "Selected" in that folder lead each event.
const G = '/assets/photos/gallery';
const E = '/assets/photos/events';

// one photo from the shared folder: [file name, width, height, alt text]
const pic = (ev) => ([name, w, h, alt]) => ({ src: `${G}/${ev}/${name}.jpg`, sm: `${G}/${ev}/${name}-sm.jpg`, w, h, alt });

const COP = ', COP 31, Antalya, November 2026';
const LAUNCH = ', launch of the Net Zero India Initiative, IIT Delhi, July 2024';
const AGRI = ', NZII workshop on the future of agriculture, IIT Delhi, December 2024';

export const GALLERY = [
  {
    id: 'g-2026-11-cop31-gauc', title: 'COP 31: GAUC pavilion panel', meta: '14 November 2026 · COP 31, Antalya', news: '2026-11-cop31',
    items: [
      ['cop31_gauc_panel_03', 1600, 1067, `Kaveri Iychettira presents NZII’s work on development-compatible net-zero pathways for India at the GAUC pavilion${COP}`],
      ['cop31_gauc_panel_05', 1066, 1600, `Kaveri Iychettira speaks at the GAUC pavilion panel${COP}`],
      ['cop31_gauc_panel_06', 1600, 924, `Panellists and participants together at the GAUC pavilion${COP}`],
      ['cop31_gauc_panel_04', 1600, 1066, `A talk on India’s net-zero targets at the GAUC pavilion${COP}`],
      ['cop31_gauc_panel_01', 1600, 899, 'Event card for the panel discussion “Global Collaborative Net-Zero Energy Transition Modeling”, GAUC pavilion, COP 31, 14 November 2026'],
      ['cop31_gauc_panel_08_pavilion', 1600, 1200, `The GAUC pavilion at the COP 31 venue${COP}`],
      ['cop31_gauc_panel_02', 1600, 1066, `A speaker presents at the GAUC pavilion panel${COP}`],
      ['cop31_gauc_panel_07', 1600, 1066, `Panellists and guests together on the GAUC pavilion stage${COP}`],
    ].map(pic('2026-11-cop31')),
  },
  {
    id: 'g-2026-11-cop31-nzx', title: 'COP 31: NZx side event', meta: '14 November 2026 · COP 31, Antalya', news: '2026-11-cop31',
    items: [
      ['cop31_nzx_side_event_02', 1600, 1106, `Speakers at the NZx side event in front of the UN Climate Change and COP 31 Türkiye backdrop${COP}`],
      ['cop31_nzx_side_event_06', 1600, 900, `Panellists at the NZx side event${COP}`],
      ['cop31_nzx_side_event_09', 900, 1600, `Speakers at the NZx side event${COP}`],
      ['cop31_nzx_side_event_10', 1600, 900, `The room for the NZx side event${COP}`],
      ['cop31_nzx_side_event_11', 1600, 900, `The audience at the NZx side event${COP}`],
      ['cop31_nzx_side_event_01', 1200, 1600, `Speakers at the NZx side event in front of the UN Climate Change and COP 31 Türkiye backdrop${COP}`],
      ['cop31_nzx_side_event_03', 1200, 1600, `Speakers together after the NZx side event${COP}`],
      ['cop31_nzx_side_event_04', 1200, 1600, `Speakers at the NZx side event${COP}`],
      ['cop31_nzx_side_event_05', 1200, 1600, `Speakers and guests at the NZx side event${COP}`],
      ['cop31_nzx_side_event_07', 1600, 900, `The panel at the NZx side event, seen from the room${COP}`],
      ['cop31_nzx_side_event_08', 900, 1600, `The panel at the NZx side event${COP}`],
    ].map(pic('2026-11-cop31')),
  },
  {
    id: 'g-2026-09-nzx', title: 'Global Net Zero X workshop', meta: 'September 2026 · Princeton University', news: '2026-09-nzx-princeton',
    items: [
      ['2026-09_nzx_workshop_us_01', 1600, 1205, 'NZII researchers with colleagues at the Inaugural Global Net-Zero X Workshop, Princeton University, September 2026'],
      ['2026-09_nzx_workshop_us_02', 1600, 1204, 'Participants in front of the Inaugural Global Net-Zero X Workshop title slide, Princeton University, September 2026'],
    ].map(pic('2026-09-nzx')),
  },
  {
    id: 'g-2025-01-conference', title: 'Conference on India’s path to net zero', meta: 'January 2025 · India Habitat Centre, New Delhi', news: '2025-01-conference',
    items: [
      { video: 'https://youtu.be/leUxPr9g_5w', label: 'Watch Day 1', src: `${E}/2025-01-conference-day1-portrait.jpg`, sm: `${E}/2025-01-conference-day1-portrait-sm.jpg`, w: 900, h: 900, alt: 'A speaker on Day 1 of the conference on India’s path to net zero, January 2025' },
      { video: 'https://youtu.be/3Y0-CJzP-_g', label: 'Watch Day 2', src: `${E}/2025-01-conference-day2-portrait.jpg`, sm: `${E}/2025-01-conference-day2-portrait-sm.jpg`, w: 900, h: 900, alt: 'A speaker on Day 2 of the conference on India’s path to net zero, January 2025' },
    ],
  },
  {
    id: 'g-2024-12-agriculture', title: 'Workshop on the future of agriculture', meta: 'December 2024 · IIT Delhi', news: '2024-09-sector-workshops',
    items: [
      ['2024-12_agriculture_workshop_room_selected', 1600, 1200, `Participants around the table${AGRI}`],
      ['2024-12_agriculture_workshop_session_selected', 1600, 1200, `A session in progress${AGRI}`],
      ['2024-12_agriculture_workshop_04', 1600, 1200, `A presentation on the future of India’s agriculture${AGRI}`],
      ['2024-12_agriculture_workshop_03', 1600, 1200, `Participants follow a presentation${AGRI}`],
      ['2024-12_agriculture_workshop_05', 1600, 1200, `The workshop room during a presentation${AGRI}`],
      ['2024-12_agriculture_workshop_06', 1600, 1200, `Speakers at the head of the table${AGRI}`],
      ['2024-12_agriculture_workshop_09', 1600, 1200, `Participants in discussion${AGRI}`],
      ['2024-12_agriculture_workshop_10', 1600, 1200, `Participants listening to a speaker${AGRI}`],
      ['2024-12_agriculture_workshop_11', 1600, 1200, `Participants review the factors that could shape agriculture${AGRI}`],
      ['2024-12_agriculture_workshop_07', 1600, 1200, `Participants in the room, with online participants on the screen${AGRI}`],
      ['2024-12_agriculture_workshop_08', 1600, 1200, `Participants during a session, with online participants on the screen${AGRI}`],
      ['2024-12_agriculture_workshop_02', 1200, 1600, `A speaker addresses the workshop${AGRI}`],
      ['2024-12_agriculture_workshop_01', 1200, 1600, `Participants taking notes${AGRI}`],
    ].map(pic('2024-12-agriculture')),
  },
  {
    id: 'g-2024-12-industry', title: 'Workshop on decarbonising industry', meta: 'December 2024 · IIT Delhi', news: '2024-09-sector-workshops',
    items: [
      ['2024-12_industry_workshop_room', 1500, 1125, 'Participants at the NZII workshop on emerging technologies for decarbonising steel, cement and petrochemicals, IIT Delhi, December 2024'],
      ['2024-12_industry_workshop_presentation', 1500, 1125, 'A presentation at the NZII workshop on decarbonising industry, IIT Delhi, December 2024'],
    ].map(pic('2024-12-industry')),
  },
  {
    id: 'g-2024-10-forests', title: 'Workshop on India’s forest futures', meta: 'October 2024 · IIT Delhi', news: '2024-09-sector-workshops',
    items: [
      ['2024-10_forests_workshop_mentimeter', 1600, 826, 'Live poll from the NZII workshop on forests: participants placed sixteen drivers of India’s forest futures, from population to climate change events, by impact and uncertainty, October 2024'],
    ].map(pic('2024-10-forests')),
  },
  {
    id: 'g-2024-09-urbanisation', title: 'Workshop on the future of urbanisation', meta: 'September 2024 · IIT Delhi', news: '2024-09-sector-workshops',
    items: [
      ['2024-09_urbanisation_workshop_group', 1600, 1200, 'Participants of the NZII workshop on the future of India’s urbanisation, IIT Delhi, September 2024'],
      ['2024-09_urbanisation_workshop_session', 1600, 1200, 'A group exercise at the NZII workshop on urbanisation, IIT Delhi, September 2024'],
    ].map(pic('2024-09-urbanisation')),
  },
  {
    id: 'g-2024-07-launch', title: 'Launch of the Net Zero India Initiative', meta: 'July 2024 · IIT Delhi', news: '2024-07-launch',
    items: [
      ['2024-07_launch_room_selected', 1600, 1205, `Participants at the launch and scenarios workshop${LAUNCH}`],
      ['2024-07_launch_nzii_team', 1600, 1205, `The NZII team${LAUNCH}`],
      ['2024-07_launch_19', 1204, 1600, `Group photo of the NZII team and guests${LAUNCH}`],
      ['2024-07_launch_20', 1204, 1600, `Group photo of the NZII team and guests${LAUNCH}`],
      ['2024-07_launch_21', 1204, 1600, `Group photo of the NZII team and guests${LAUNCH}`],
      ['2024-07_launch_gathering', 1600, 1205, `Participants in the room${LAUNCH}`],
      ['2024-07_launch_online_selected', 1600, 983, `The opening presentation, “Examining development compatible net-zero pathways for India”, shared with online participants${LAUNCH}`],
      ['2024-07_launch_01', 1600, 1200, `Participants around the table${LAUNCH}`],
      ['2024-07_launch_02', 1600, 1200, `Participants in discussion${LAUNCH}`],
      ['2024-07_launch_03', 1600, 1200, `Participants listening${LAUNCH}`],
      ['2024-07_launch_04', 1600, 1200, `Participants follow the discussion${LAUNCH}`],
      ['2024-07_launch_05', 1600, 1200, `Results shown on the screens during the workshop${LAUNCH}`],
      ['2024-07_launch_06', 1600, 1200, `Participants during a session${LAUNCH}`],
      ['2024-07_launch_07', 1600, 1200, `Participants at the table${LAUNCH}`],
      ['2024-07_launch_08', 1600, 1200, `The room during a session${LAUNCH}`],
      ['2024-07_launch_09', 1600, 1200, `Workshop results on the screens${LAUNCH}`],
      ['2024-07_launch_10', 1600, 1200, `Participants with workshop results on screen${LAUNCH}`],
      ['2024-07_launch_11', 1600, 1200, `Participants working on laptops during an exercise${LAUNCH}`],
      ['2024-07_launch_12', 1600, 1200, `The room during an exercise${LAUNCH}`],
      ['2024-07_launch_13', 1200, 1600, `Participants during a session${LAUNCH}`],
      ['2024-07_launch_14', 1600, 1200, `Participants in discussion${LAUNCH}`],
      ['2024-07_launch_15', 1600, 1200, `Participants listening to a speaker${LAUNCH}`],
      ['2024-07_launch_16', 1600, 1200, `Participants around the table${LAUNCH}`],
      ['2024-07_launch_17', 1600, 1200, `A wide view of the room during the workshop${LAUNCH}`],
      ['2024-07_launch_18', 1600, 1205, `A wide view of the workshop${LAUNCH}`],
      ['2024-07_launch_22', 1600, 1200, `Participants at the workshop${LAUNCH}`],
      ['2024-07_launch_23', 1600, 1200, `Participants listening during a session${LAUNCH}`],
      ['2024-07_launch_online_05', 1600, 720, `Word cloud of participants’ answers on what drives India’s potential to develop until 2070${LAUNCH}`],
    ].map(pic('2024-07-launch')),
  },
];

/** Gallery anchor for a News & Events entry, if that event has photos. */
export const galleryFor = (newsId) => GALLERY.find((g) => g.news === newsId)?.id;
