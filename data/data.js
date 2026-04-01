/* ── Shared app state ── */
var typeF = 'all';
var activeW = null;

/* ── POI type definitions ── */
var PT = {
    hut:    { icon: '🏠', color: '#d97706', sz: 22 },
    camp:   { icon: '⛺', color: '#0369a1', sz: 20 },
    water:  { icon: '💧', color: '#0891b2', sz: 19 },
    peak:   { icon: '🏔', color: '#7c3aed', sz: 20 },
    view:   { icon: '📸', color: '#16a34a', sz: 19 },
    danger: { icon: '⚠️', color: '#dc2626', sz: 20 },
    start:  { icon: '🚦', color: '#059669', sz: 21 }
};

var BOOKING_URL = 'https://bookings.doc.govt.nz/Web/#!greatwalk-result';

/* ── Users ── */
var USERS = {
    alice: {
        name: 'Alice Chen', bio: '走遍南島 Great Walks，熱愛峽灣地形。', color: '#6d28d9', emoji: '👩', walks: 4, reports: 12, gpxCount: 3,
        rd: [{ type: '💧 水源', poi: 'Mackinnon Pass', walk: 'Milford Track', status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-10' }]
    },
    bob: {
        name: 'Bob Tanner', bio: '登山嚮導，專跑 Tongariro 區域。', color: '#b45309', emoji: '🧔', walks: 7, reports: 28, gpxCount: 6,
        rd: [{ type: '⚠️ 崩塌', poi: 'Red Crater 北坡', walk: 'Tongariro', status: '⚠️ 留意', sC: '#d97706', sBg: '#fef3c7', date: '2024-05-08' }]
    },
    carol: {
        name: 'Carol Ng', bio: '獨木舟愛好者，走過 Whanganui x3。', color: '#0369a1', emoji: '🏄‍♀️', walks: 3, reports: 9, gpxCount: 4,
        rd: [{ type: '🌊 水位', poi: 'Whanganui River', walk: 'Whanganui Journey', status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-11' }]
    },
    dave: {
        name: 'Dave Kim', bio: 'Stewart Island 在地人，kiwi 觀察者。', color: '#15803d', emoji: '🦜', walks: 5, reports: 17, gpxCount: 2,
        rd: [{ type: '🐾 kiwi', poi: 'Port William', walk: 'Rakiura Track', status: '✅ 目擊', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-10' }]
    }
};

/* ── Walks ── */
var walks = [
    {
        id: 'tongariro', name: 'Tongariro Alpine Crossing', type: 'walk', days: 1, dist: '19.4', gain: '765', diff: 'moderate', region: 'north', emoji: '🌋', color: '#e74c3c', permit: false,
        desc: '穿越活火山地形、翡翠火山口湖，北島最壯觀的一日路線。',
        center: [-39.13, 175.64], zoom: 12,
        gpxLine: [[-39.170,175.540],[-39.163,175.558],[-39.152,175.572],[-39.143,175.591],[-39.134,175.610],[-39.127,175.628],[-39.120,175.645],[-39.115,175.662],[-39.118,175.678],[-39.124,175.698],[-39.130,175.718],[-39.135,175.730]],
        pois: [
            { name: 'Mangatepopo Trailhead', km: 0, elev: 1120, type: 'start', lat: -39.170, lng: 175.540 },
            { name: 'Soda Springs', km: 3.5, elev: 1375, type: 'water', lat: -39.158, lng: 175.560, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'South Crater', km: 7, elev: 1650, type: 'view', lat: -39.143, lng: 175.591 },
            { name: 'Red Crater', km: 9.5, elev: 1886, type: 'peak', lat: -39.130, lng: 175.626, status: '⚠️ 強風留意', sC: '#d97706', sBg: '#fef3c7' },
            { name: 'Emerald Lakes', km: 11, elev: 1720, type: 'view', lat: -39.122, lng: 175.645, status: '✅ 開放' },
            { name: '崩塌繞行區', km: 14, elev: 1400, type: 'danger', lat: -39.120, lng: 175.680, status: '⚠️ 依路標繞行', sC: '#dc2626', sBg: '#fee2e2' },
            { name: 'Ketetahi Trailhead', km: 19.4, elev: 760, type: 'start', lat: -39.135, lng: 175.730 }
        ],
        elev: [1120,1200,1310,1430,1540,1640,1750,1850,1886,1820,1730,1650,1540,1420,1280,1100,930,830,760],
        huts: [], camps: [],
        reports: [
            { user: 'bob', type: '⚠️ 崩塌', poi: 'Red Crater 北坡', status: '⚠️ 留意', sC: '#d97706', sBg: '#fef3c7', date: '2024-05-08' },
            { user: 'bob', type: '📶 訊號', poi: '全線', status: '✅ 部分', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-06' }
        ]
    },
    {
        id: 'milford', name: 'Milford Track', type: 'walk', days: 4, dist: '53.5', gain: '1100', diff: 'moderate', region: 'south', emoji: '🏔', color: '#2980b9', permit: true,
        desc: '世界最美步道，峽灣國家公園核心，Sutherland Falls 落差 580m。',
        center: [-44.78, 168.12], zoom: 11,
        gpxLine: [[-44.650,168.050],[-44.665,168.062],[-44.682,168.070],[-44.700,168.079],[-44.718,168.085],[-44.736,168.092],[-44.752,168.100],[-44.768,168.109],[-44.783,168.118],[-44.800,168.128],[-44.820,168.140],[-44.845,168.152],[-44.870,168.163],[-44.892,168.172],[-44.910,168.180]],
        pois: [
            { name: 'Glade Wharf', km: 0, elev: 75, type: 'start', lat: -44.650, lng: 168.050 },
            { name: 'Clinton River 水源', km: 8, elev: 130, type: 'water', lat: -44.682, lng: 168.070, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Clinton Hut', km: 16, elev: 180, type: 'hut', lat: -44.718, lng: 168.085, overnight: true, beds: 40, fee: 65, status: '✅ 正常開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Mintaro Hut', km: 33, elev: 680, type: 'hut', lat: -44.768, lng: 168.109, overnight: true, beds: 40, fee: 65, status: '✅ 正常開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Mackinnon Pass', km: 37, elev: 1073, type: 'peak', lat: -44.783, lng: 168.118 },
            { name: 'Sutherland Falls 觀景', km: 40, elev: 500, type: 'view', lat: -44.800, lng: 168.128 },
            { name: 'Dumpling Hut', km: 45, elev: 180, type: 'hut', lat: -44.820, lng: 168.140, overnight: true, beds: 40, fee: 65, status: '✅ 正常開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Sandfly Point', km: 53.5, elev: 10, type: 'start', lat: -44.910, lng: 168.180 }
        ],
        elev: [75,100,140,180,240,330,470,620,780,1073,940,730,480,280,180,120,70,30,10],
        huts: ['Clinton Hut','Mintaro Hut','Dumpling Hut'], camps: [],
        reports: [
            { user: 'alice', type: '🏠 山屋', poi: 'Clinton Hut', status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-11' },
            { user: 'alice', type: '💧 水源', poi: 'Mintaro Hut', status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-09' }
        ]
    },
    {
        id: 'routeburn', name: 'Routeburn Track', type: 'walk', days: 3, dist: '32', gain: '1255', diff: 'moderate', region: 'south', emoji: '🌿', color: '#27ae60', permit: true,
        desc: '橫跨主分水嶺，Harris Saddle 360° 視野，連接兩大國家公園。',
        center: [-44.68, 168.20], zoom: 11,
        gpxLine: [[-44.720,168.110],[-44.717,168.128],[-44.713,168.148],[-44.708,168.168],[-44.703,168.190],[-44.697,168.210],[-44.692,168.230],[-44.686,168.252],[-44.679,168.272],[-44.673,168.290]],
        pois: [
            { name: 'Routeburn Shelter', km: 0, elev: 395, type: 'start', lat: -44.720, lng: 168.110 },
            { name: 'Routeburn Falls 水源', km: 7, elev: 750, type: 'water', lat: -44.713, lng: 168.148, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Routeburn Falls Hut', km: 10, elev: 1005, type: 'hut', lat: -44.708, lng: 168.168, overnight: true, beds: 48, fee: 60, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Harris Saddle', km: 14, elev: 1255, type: 'peak', lat: -44.697, lng: 168.210, status: '⚠️ 強風', sC: '#d97706', sBg: '#fef3c7' },
            { name: 'Lake Harris', km: 15.5, elev: 1180, type: 'view', lat: -44.692, lng: 168.230 },
            { name: 'Lake Mackenzie Hut', km: 23, elev: 920, type: 'hut', lat: -44.679, lng: 168.272, overnight: true, beds: 50, fee: 60, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: '崩塌已清除', km: 27, elev: 720, type: 'danger', lat: -44.675, lng: 168.282, status: '✅ 已清除', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'The Divide', km: 32, elev: 530, type: 'start', lat: -44.673, lng: 168.290 }
        ],
        elev: [395,560,760,910,1005,1120,1220,1255,1195,1090,920,810,710,620,530],
        huts: ['Routeburn Falls Hut','Lake Mackenzie Hut'], camps: ['Lake Mackenzie Camp'],
        reports: [{ user: 'alice', type: '💧 水源', poi: 'Routeburn Falls', status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-10' }]
    },
    {
        id: 'kepler', name: 'Kepler Track', type: 'walk', days: 4, dist: '60', gain: '1600', diff: 'hard', region: 'south', emoji: '🏕', color: '#8e44ad', permit: true,
        desc: '環形路線登上 Luxmore 1472m，俯瞰 Fiordland 峽灣，體能挑戰高。',
        center: [-45.44, 167.73], zoom: 11,
        gpxLine: [[-45.420,167.710],[-45.412,167.678],[-45.408,167.645],[-45.413,167.612],[-45.422,167.585],[-45.437,167.573],[-45.453,167.588],[-45.468,167.618],[-45.475,167.655],[-45.470,167.692],[-45.455,167.715],[-45.437,167.722],[-45.420,167.710]],
        pois: [
            { name: 'Te Anau Control Gates', km: 0, elev: 210, type: 'start', lat: -45.420, lng: 167.710 },
            { name: 'Brod Bay Camp', km: 6, elev: 210, type: 'camp', lat: -45.408, lng: 167.645, status: '✅ 開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Luxmore 水源', km: 11, elev: 800, type: 'water', lat: -45.415, lng: 167.612, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Luxmore Hut', km: 14, elev: 1085, type: 'hut', lat: -45.422, lng: 167.585, overnight: true, beds: 54, fee: 65, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Luxmore Peak', km: 16, elev: 1472, type: 'peak', lat: -45.437, lng: 167.573, status: '⚠️ 積雪留意', sC: '#d97706', sBg: '#fef3c7' },
            { name: 'Iris Burn Hut', km: 28, elev: 540, type: 'hut', lat: -45.468, lng: 167.618, overnight: true, beds: 50, fee: 65, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Moturau Hut', km: 46, elev: 210, type: 'hut', lat: -45.455, lng: 167.715, overnight: true, beds: 40, fee: 65, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Te Anau', km: 60, elev: 210, type: 'start', lat: -45.420, lng: 167.710 }
        ],
        elev: [210,360,580,820,1085,1290,1472,1340,1080,780,540,370,250,210,210],
        huts: ['Luxmore Hut','Iris Burn Hut','Moturau Hut'], camps: ['Brod Bay Camp'],
        reports: [{ user: 'dave', type: '⚠️ 積雪', poi: 'Luxmore 頂段', status: '⚠️ 留意', sC: '#d97706', sBg: '#fef3c7', date: '2024-05-08' }]
    },
    {
        id: 'abel', name: 'Abel Tasman Coast Track', type: 'walk', days: 5, dist: '60', gain: '790', diff: 'easy', region: 'south', emoji: '🏖', color: '#f39c12', permit: false,
        desc: '黃金沙灘與翡翠海灣交替，可搭水上計程車，最輕鬆愜意的路線。',
        center: [-40.85, 172.97], zoom: 10,
        gpxLine: [[-40.910,172.890],[-40.895,172.910],[-40.878,172.930],[-40.862,172.952],[-40.848,172.972],[-40.832,172.993],[-40.818,173.013],[-40.800,173.030]],
        pois: [
            { name: 'Marahau', km: 0, elev: 5, type: 'start', lat: -40.910, lng: 172.890 },
            { name: 'Anchorage Hut', km: 14, elev: 15, type: 'hut', lat: -40.862, lng: 172.952, overnight: true, beds: 26, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Bark Bay 水源', km: 18, elev: 10, type: 'water', lat: -40.848, lng: 172.972, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Bark Bay Hut', km: 29, elev: 10, type: 'hut', lat: -40.832, lng: 172.993, overnight: true, beds: 24, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Awaroa Hut', km: 42, elev: 8, type: 'hut', lat: -40.818, lng: 173.013, overnight: true, beds: 26, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Wainui', km: 60, elev: 20, type: 'start', lat: -40.800, lng: 173.030 }
        ],
        elev: [5,60,120,80,40,50,130,180,120,60,30,40,80,50,20],
        huts: ['Anchorage Hut','Bark Bay Hut','Awaroa Hut'], camps: ['Anchorage Camp','Bark Bay Camp'],
        reports: [{ user: 'carol', type: '💧 水源', poi: 'Bark Bay', status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-12' }]
    },
    {
        id: 'whanganui', name: 'Whanganui Journey', type: 'kayak', days: 5, dist: '145', gain: '0', diff: 'easy', region: 'north', emoji: '🚣', color: '#16a085', permit: false,
        desc: '唯一獨木舟 Great Walk，順流 145km 穿越原始雨林與毛利文化聖地。',
        center: [-39.58, 175.10], zoom: 9,
        gpxLine: [[-38.880,175.320],[-39.020,175.262],[-39.155,175.205],[-39.285,175.145],[-39.415,175.090],[-39.545,175.038],[-39.700,175.000]],
        pois: [
            { name: 'Taumarunui', km: 0, elev: 160, type: 'start', lat: -38.880, lng: 175.320 },
            { name: 'Ohinepane Camp', km: 19, elev: 140, type: 'camp', lat: -39.020, lng: 175.262, status: '✅ 開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Whakahoro Hut', km: 55, elev: 100, type: 'hut', lat: -39.155, lng: 175.205, overnight: true, beds: 20, fee: 15, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Bridge to Nowhere', km: 78, elev: 80, type: 'view', lat: -39.285, lng: 175.145 },
            { name: 'John Coull Hut', km: 90, elev: 70, type: 'hut', lat: -39.415, lng: 175.090, overnight: true, beds: 30, fee: 15, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Mangapurua Camp', km: 115, elev: 50, type: 'camp', lat: -39.545, lng: 175.038, status: '✅ 開放', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Pipiriki', km: 145, elev: 30, type: 'start', lat: -39.700, lng: 175.000 }
        ],
        elev: [160,150,140,130,115,100,88,78,70,63,55,48,42,36,30],
        huts: ['Whakahoro Hut','John Coull Hut'], camps: ['Ohinepane Camp','Mangapurua Camp'],
        reports: [{ user: 'carol', type: '🌊 水位', poi: 'Whanganui River', status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-11' }]
    },
    {
        id: 'rakiura', name: 'Rakiura Track', type: 'walk', days: 3, dist: '36', gain: '1150', diff: 'moderate', region: 'south', emoji: '🌿', color: '#2ecc71', permit: false,
        desc: 'Stewart Island 環形，極高機率目擊 kiwi，夜見南極光。',
        center: [-46.90, 168.12], zoom: 11,
        gpxLine: [[-46.900,168.100],[-46.882,168.075],[-46.858,168.068],[-46.848,168.098],[-46.858,168.135],[-46.880,168.155],[-46.900,168.140],[-46.900,168.100]],
        pois: [
            { name: 'Oban', km: 0, elev: 10, type: 'start', lat: -46.900, lng: 168.100 },
            { name: 'Port William Hut', km: 12, elev: 50, type: 'hut', lat: -46.858, lng: 168.068, overnight: true, beds: 26, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Kiwi 目擊熱區', km: 14, elev: 80, type: 'view', lat: -46.848, lng: 168.098, status: '✅ 高機率', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'North Arm Hut', km: 23, elev: 80, type: 'hut', lat: -46.880, lng: 168.155, overnight: true, beds: 24, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Oban (終點)', km: 36, elev: 10, type: 'start', lat: -46.900, lng: 168.100 }
        ],
        elev: [10,100,350,700,1050,1150,900,600,300,80,10],
        huts: ['Port William Hut','North Arm Hut'], camps: [],
        reports: [{ user: 'dave', type: '🐾 kiwi', poi: 'Port William 附近', status: '✅ 目擊', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-10' }]
    },
    {
        id: 'paparoa', name: 'Paparoa Track', type: 'walk', days: 3, dist: '55', gain: '1400', diff: 'hard', region: 'south', emoji: '🪨', color: '#7f8c8d', permit: false,
        desc: '2019 最新，石灰岩峭壁與西海岸雨林，步道與登山車道並行。',
        center: [-42.12, 171.45], zoom: 11,
        gpxLine: [[-42.100,171.330],[-42.105,171.366],[-42.112,171.400],[-42.120,171.435],[-42.130,171.465],[-42.140,171.495],[-42.150,171.522],[-42.155,171.545]],
        pois: [
            { name: 'Punakaiki', km: 0, elev: 10, type: 'start', lat: -42.100, lng: 171.330 },
            { name: 'Pororari Gorge', km: 5, elev: 120, type: 'view', lat: -42.105, lng: 171.366 },
            { name: 'Pororari 水源', km: 12, elev: 280, type: 'water', lat: -42.110, lng: 171.390, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Pororari Hut', km: 18, elev: 480, type: 'hut', lat: -42.120, lng: 171.435, overnight: true, beds: 20, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: '主稜線 Peak', km: 28, elev: 1175, type: 'peak', lat: -42.132, lng: 171.472 },
            { name: '泥濘路段', km: 30, elev: 1000, type: 'danger', lat: -42.135, lng: 171.480, status: '⚠️ 泥濘', sC: '#d97706', sBg: '#fef3c7' },
            { name: 'Ces Clark Hut', km: 35, elev: 950, type: 'hut', lat: -42.143, lng: 171.502, overnight: true, beds: 20, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Blackball', km: 55, elev: 250, type: 'start', lat: -42.155, lng: 171.545 }
        ],
        elev: [10,80,200,380,480,700,950,1100,1175,1050,950,840,700,500,350,250],
        huts: ['Pororari Hut','Ces Clark Hut'], camps: [],
        reports: [{ user: 'bob', type: '⚠️ 路況', poi: '上山段', status: '⚠️ 泥濘', sC: '#d97706', sBg: '#fef3c7', date: '2024-05-11' }]
    },
    {
        id: 'heaphy', name: 'Heaphy Track', type: 'walk', days: 5, dist: '78.4', gain: '1550', diff: 'moderate', region: 'south', emoji: '🌴', color: '#e67e22', permit: false,
        desc: '穿越卡胡朗吉國家公園，棕櫚樹海岸是紐西蘭獨有景色。',
        center: [-40.92, 172.43], zoom: 10,
        gpxLine: [[-40.730,172.850],[-40.768,172.730],[-40.808,172.612],[-40.845,172.495],[-40.878,172.402],[-40.908,172.312],[-40.938,172.222],[-40.963,172.143]],
        pois: [
            { name: 'Brown Hut', km: 0, elev: 140, type: 'start', lat: -40.730, lng: 172.850 },
            { name: 'Perry Saddle Hut', km: 23, elev: 900, type: 'hut', lat: -40.808, lng: 172.612, overnight: true, beds: 26, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Gouland Downs 景觀', km: 28, elev: 800, type: 'view', lat: -40.832, lng: 172.550 },
            { name: 'Saxon Hut', km: 39, elev: 680, type: 'hut', lat: -40.878, lng: 172.402, overnight: true, beds: 26, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'James Mackay Hut', km: 56, elev: 940, type: 'hut', lat: -40.925, lng: 172.268, overnight: true, beds: 26, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: '棕櫚樹海岸', km: 62, elev: 20, type: 'view', lat: -40.943, lng: 172.192 },
            { name: 'Lewis Hut', km: 66, elev: 50, type: 'hut', lat: -40.955, lng: 172.156, overnight: true, beds: 20, fee: 40, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Kohaihai', km: 78.4, elev: 10, type: 'start', lat: -40.963, lng: 172.143 }
        ],
        elev: [140,360,700,900,820,750,700,720,900,780,500,200,80,50,10],
        huts: ['Perry Saddle Hut','Saxon Hut','James Mackay Hut','Lewis Hut'], camps: ['Perry Saddle Camp'],
        reports: [{ user: 'carol', type: '🐾 野生動物', poi: '西海岸段', status: 'ℹ️ Weka', sC: '#2563eb', sBg: '#dbeafe', date: '2024-05-10' }]
    },
    {
        id: 'lake', name: 'Lake Waikaremoana Track', type: 'walk', days: 4, dist: '46', gain: '1322', diff: 'moderate', region: 'north', emoji: '🏞', color: '#3498db', permit: true,
        desc: '環繞 Waikaremoana 湖，Panekiri 山脊全湖視野震撼人心。',
        center: [-38.78, 177.12], zoom: 11,
        gpxLine: [[-38.820,177.100],[-38.800,177.070],[-38.778,177.053],[-38.757,177.080],[-38.743,177.118],[-38.753,177.157],[-38.775,177.175],[-38.805,177.162],[-38.820,177.128],[-38.820,177.100]],
        pois: [
            { name: 'Onepoto', km: 0, elev: 590, type: 'start', lat: -38.820, lng: 177.100 },
            { name: 'Panekiri Hut', km: 9, elev: 1180, type: 'hut', lat: -38.780, lng: 177.065, overnight: true, beds: 36, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Panekiri Peak', km: 11, elev: 1322, type: 'peak', lat: -38.770, lng: 177.058 },
            { name: '湖岸水源', km: 20, elev: 600, type: 'water', lat: -38.748, lng: 177.100, status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Waiopaoa Hut', km: 21, elev: 620, type: 'hut', lat: -38.745, lng: 177.118, overnight: true, beds: 18, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Marauiti Hut', km: 30, elev: 600, type: 'hut', lat: -38.755, lng: 177.157, overnight: true, beds: 24, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Whanganui Hut', km: 40, elev: 590, type: 'hut', lat: -38.805, lng: 177.162, overnight: true, beds: 16, fee: 55, status: '✅ 正常', sC: '#16a34a', sBg: '#dcfce7' },
            { name: 'Hopuruahine', km: 46, elev: 585, type: 'start', lat: -38.820, lng: 177.128 }
        ],
        elev: [590,800,1050,1250,1322,1200,1000,780,620,610,600,595,590,588,585],
        huts: ['Panekiri Hut','Waiopaoa Hut','Marauiti Hut','Whanganui Hut'], camps: ['Marauiti Camp'],
        reports: [{ user: 'alice', type: '💧 水源', poi: 'Panekiri Hut', status: '✅ 充足', sC: '#16a34a', sBg: '#dcfce7', date: '2024-05-11' }]
    }
];

/* ── Community GPX tracks ── */
var COMMUNITY_GPXS = [
    { id: 'cg1',  walkId: 'tongariro', user: 'bob',   date: '2024-05-08', dist: '19.6', gain: '780',  color: '#b45309', note: '逆走版本，從 Ketetahi 出發',       line: [[-39.135,175.730],[-39.130,175.718],[-39.124,175.698],[-39.118,175.678],[-39.115,175.662],[-39.120,175.645],[-39.127,175.628],[-39.134,175.610],[-39.143,175.591],[-39.152,175.572],[-39.163,175.558],[-39.170,175.540]] },
    { id: 'cg2',  walkId: 'tongariro', user: 'alice', date: '2024-04-22', dist: '19.4', gain: '765',  color: '#6d28d9', note: '標準方向，天氣晴朗',               line: [[-39.170,175.540],[-39.158,175.558],[-39.148,175.575],[-39.140,175.594],[-39.132,175.613],[-39.125,175.631],[-39.118,175.648],[-39.114,175.664],[-39.117,175.681],[-39.123,175.700],[-39.130,175.720],[-39.135,175.730]] },
    { id: 'cg3',  walkId: 'milford',   user: 'alice', date: '2024-05-11', dist: '53.7', gain: '1115', color: '#6d28d9', note: 'Day 1-4 完整紀錄',                  line: [[-44.650,168.050],[-44.668,168.063],[-44.685,168.071],[-44.703,168.081],[-44.720,168.086],[-44.738,168.093],[-44.754,168.102],[-44.770,168.111],[-44.785,168.120],[-44.802,168.130],[-44.822,168.142],[-44.848,168.154],[-44.872,168.165],[-44.894,168.173],[-44.910,168.180]] },
    { id: 'cg4',  walkId: 'routeburn', user: 'bob',   date: '2024-03-10', dist: '32.2', gain: '1260', color: '#b45309', note: '雨天紀錄，Harris Saddle 雲霧',     line: [[-44.720,168.110],[-44.716,168.130],[-44.712,168.150],[-44.707,168.170],[-44.702,168.192],[-44.696,168.212],[-44.691,168.233],[-44.685,168.254],[-44.678,168.274],[-44.673,168.290]] },
    { id: 'cg5',  walkId: 'kepler',    user: 'dave',  date: '2024-02-18', dist: '60.5', gain: '1620', color: '#15803d', note: '完整環形，Luxmore 頂部積雪',       line: [[-45.420,167.710],[-45.411,167.677],[-45.407,167.644],[-45.412,167.610],[-45.421,167.584],[-45.437,167.572],[-45.454,167.588],[-45.469,167.619],[-45.476,167.656],[-45.471,167.693],[-45.456,167.716],[-45.437,167.723],[-45.420,167.710]] },
    { id: 'cg6',  walkId: 'abel',      user: 'carol', date: '2024-04-05', dist: '61',   gain: '800',  color: '#0369a1', note: '搭水上計程車省略最後一段',         line: [[-40.910,172.890],[-40.893,172.912],[-40.876,172.933],[-40.860,172.954],[-40.846,172.974],[-40.830,172.995],[-40.816,173.015],[-40.800,173.030]] },
    { id: 'cg7',  walkId: 'whanganui', user: 'carol', date: '2024-01-20', dist: '145',  gain: '0',    color: '#0369a1', note: '5日獨木舟全程，水位偏低',           line: [[-38.880,175.320],[-39.025,175.260],[-39.158,175.203],[-39.288,175.143],[-39.418,175.088],[-39.548,175.036],[-39.700,175.000]] },
    { id: 'cg8',  walkId: 'rakiura',   user: 'dave',  date: '2024-05-10', dist: '36.3', gain: '1158', color: '#15803d', note: '目擊 kiwi！強烈推薦夜間出發',       line: [[-46.900,168.100],[-46.881,168.074],[-46.857,168.067],[-46.847,168.097],[-46.857,168.136],[-46.879,168.156],[-46.900,168.141],[-46.900,168.100]] },
    { id: 'cg9',  walkId: 'paparoa',   user: 'bob',   date: '2024-04-30', dist: '55.5', gain: '1410', color: '#b45309', note: '泥濘嚴重，登山車道段較佳',         line: [[-42.100,171.330],[-42.106,171.368],[-42.113,171.402],[-42.121,171.437],[-42.131,171.467],[-42.141,171.497],[-42.151,171.524],[-42.155,171.545]] },
    { id: 'cg10', walkId: 'heaphy',    user: 'carol', date: '2024-03-25', dist: '78.6', gain: '1560', color: '#0369a1', note: '棕櫚樹海岸段日落美景',             line: [[-40.730,172.850],[-40.770,172.728],[-40.810,172.610],[-40.847,172.493],[-40.880,172.400],[-40.910,172.310],[-40.940,172.220],[-40.963,172.143]] },
    { id: 'cg11', walkId: 'lake',      user: 'alice', date: '2024-05-11', dist: '46.2', gain: '1330', color: '#6d28d9', note: 'Panekiri 山脊雲海壯觀',            line: [[-38.820,177.100],[-38.799,177.069],[-38.777,177.052],[-38.756,177.079],[-38.742,177.119],[-38.752,177.158],[-38.774,177.176],[-38.804,177.163],[-38.820,177.129],[-38.820,177.100]] }
];
