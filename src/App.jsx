import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, User, ClipboardList, Home, CheckCircle, 
  Search, MessageSquare, Sparkles, ChevronLeft, 
  PlusCircle, UserCircle, Share2, Flame, Trophy, 
  Image as ImageIcon, ChevronDown, X, Send
} from 'lucide-react';

// --- 核心数据集: 20个社团 ---
const CLUB_DATA = [
  { id: 1, name: '巅峰篮球联盟', category: '运动', description: '校队选拔摇篮，每周固定联赛。', likes: 560, image: 'https://picsum.photos/seed/ball8/800/600', detail: '这里有最专业的训练场地和系统的技术指导，定期举办全校“3V3”争霸赛。' },
  { id: 2, name: 'ACE网球社', category: '运动', description: '热血挥拍，享受阳光下的运动。', likes: 450, image: 'https://picsum.photos/seed/tennis1/800/600', detail: '网球不仅是运动，更是一种优雅的生活方式。无论你是零基础新手还是资深球员。' },
  { id: 3, name: '山河徒步社', category: '运动', description: '走出校园，用脚步丈量自然。', likes: 180, image: 'https://picsum.photos/seed/hike3/800/600', detail: '我们专注于周边山野探索，推崇无痕山林的环保理念。每月一次中长途徒步。' },
  { id: 4, name: '极客开发者', category: '科技', description: '代码改变世界，专注开源项目。', likes: 610, image: 'https://picsum.photos/seed/code5/800/600', detail: '这里是极客的乐园。我们钻研前沿技术，定期举办开发者大赛。' },
  { id: 5, name: 'RoboX机器人队', category: '科技', description: '硬核机械工程，角逐全国竞赛。', likes: 420, image: 'https://picsum.photos/seed/robot7/800/600', detail: '从图纸设计到电路焊接，我们亲手打造属于自己的战机。' },
  { id: 6, name: 'Soul舞动协会', category: '舞蹈', description: '释放活力，定义你的街头范。', likes: 580, image: 'https://picsum.photos/seed/dance2/800/600', detail: '涵盖多种街舞舞种。这里没有门槛，只有对舞蹈的热爱。' },
  { id: 7, name: '拾光摄影协会', category: '艺术', description: '用镜头发现美，定格永恒。', likes: 520, image: 'https://picsum.photos/seed/camera/800/600', detail: '从胶片机到数码单反。我们定期举办校园摄影联展。' },
  { id: 8, name: '指尖吉他社', category: '艺术', description: '拨动心弦，寻找校园合伙人。', likes: 390, image: 'https://picsum.photos/seed/guitar/800/600', detail: '提供免费吉他教学，帮助大家组建自己的乐队。' },
  { id: 9, name: '睿智辩论社', category: '思辨', description: '唇枪舌战，辩出逻辑真相。', likes: 340, image: 'https://picsum.photos/seed/talk/800/600', detail: '提升思辨能力与表达技巧。我们参加全国大学生辩论赛。' },
  { id: 10, name: '模拟联合国', category: '思辨', description: '立足校园，俯瞰国际风云。', likes: 410, image: 'https://picsum.photos/seed/world/800/600', detail: '模拟联合国大会，扮演各国外交官。提升外语能力和国际视野。' },
  { id: 11, name: '云霓古典舞', category: '舞蹈', description: '身韵并进，传承东方美学。', likes: 240, image: 'https://picsum.photos/seed/dance5/800/600', detail: '水袖翻飞，步履轻盈。致力于古典舞蹈推广。' },
  { id: 12, name: '羽林风羽毛球', category: '运动', description: '灵动挥拍，强身健体首选。', likes: 320, image: 'https://picsum.photos/seed/badminton/800/600', detail: '专业教练指导，长期承包校体育馆场地。' },
  { id: 13, name: '清波游泳社', category: '运动', description: '在水中释放压力，磨炼意志。', likes: 210, image: 'https://picsum.photos/seed/swim/800/600', detail: '专注于游泳技能提升和水上安全教育。' },
  { id: 14, name: 'AI算法研究会', category: '科技', description: '探索智能前沿，玩转深度学习。', likes: 290, image: 'https://picsum.photos/seed/ai/800/600', detail: '深入解析神经网络，分享人工智能最新进展。' },
  { id: 15, name: '云端无人机', category: '科技', description: '以上帝视角，记录校园航拍。', likes: 350, image: 'https://picsum.photos/seed/drone/800/600', detail: '涵盖无人机组装、编程操控及航拍创作。' },
  { id: 16, name: '现代舞工作室', category: '舞蹈', description: '用身体说话，探索当代艺术。', likes: 190, image: 'https://picsum.photos/seed/dance_modern/800/600', detail: '突破框架，专注于现代舞即兴和剧目编排。' },
  { id: 17, name: '光影电影公社', category: '艺术', description: '分享电影人生，记录不凡瞬间。', likes: 480, image: 'https://picsum.photos/seed/movie/800/600', detail: '每周五晚露天电影放映，剧本创作。' },
  { id: 18, name: '墨色书画社', category: '艺术', description: '翰墨飘香，静心研习书画。', likes: 270, image: 'https://picsum.photos/seed/art_paint/800/600', detail: '书法、国画、油画。校园中的一方净土。' },
  { id: 19, name: '迷雾推理社', category: '思辨', description: '剧本杀爱好者，寻找校园神探。', likes: 310, image: 'https://picsum.photos/seed/detective/800/600', detail: '专注于逻辑推理与剧本演绎。组织高质量线下活动。' },
  { id: 20, name: '国标社交舞', category: '舞蹈', description: '优雅华尔兹，社交加分项。', likes: 150, image: 'https://picsum.photos/seed/waltz/800/600', detail: '提升气质，结交益友。教授基础社交礼仪。' },
];

const MOCK_POSTS = [
  { id: 101, title: "XX社团招新真的太坑了，大家避雷！", author: "路人甲", category: "社团避雷", time: "2小时前", content: "面试流程极其混乱，学长学姐态度傲慢，还强制买会服。所谓的交流会其实就是拉干活，大家千万慎重！" },
  { id: 102, title: "拾光摄影协会的学长学姐超温柔，强烈安利！", author: "小透明", category: "社团安利", time: "5小时前", content: "不仅教你怎么用单反，还带我们去校外采风，出片率极高！社内氛围特别好，没有那种阶级感。" },
  { id: 103, title: "极客社大一新生可以参加吗？", author: "求知者", category: "我有问题", time: "昨天", content: "想请教下学长学姐，零基础进去会不会跟不上？需要自带电脑吗？听说是搞开发的压力大不大？" },
  { id: 104, title: "想问下街舞社一般什么时候训练？", author: "舞动青春", category: "我有问题", time: "3小时前", content: "我是大一新生，想加街舞社，想问下训练时间会不会和晚自习冲突？" },
  { id: 105, title: "模拟联合国招新面经分享，包过！", author: "外交达人", category: "社团安利", time: "12小时前", content: "模联面试其实不难，重点在于你的逻辑性和是否关注时政，我总结了几个必考题..." },
];

const INTEREST_OPTIONS = ["摄影", "编程", "篮球", "舞蹈", "辩论", "徒步", "网球", "电影", "画画", "音乐", "机器人", "无人机"];

// --- 辅助组件：安全图片加载 ---
const SafeImage = ({ src, alt, className }) => {
  const [error, setError] = useState(false);
  const gradients = ['from-indigo-500 to-purple-600', 'from-pink-500 to-rose-600', 'from-cyan-500 to-blue-600', 'from-emerald-500 to-teal-600'];
  const fallbackGrad = gradients[Math.floor(Math.random() * gradients.length)];

  if (error) {
    return (
      <div className={`${className} bg-gradient-to-br ${fallbackGrad} flex flex-col items-center justify-center text-white p-4`}>
        <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center mb-2 border border-white/30">
          <span className="text-xl font-black">{alt?.[0]}</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest opacity-70">优质社团</span>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} />;
};

export default function App() {
  const [view, setView] = useState('home'); 
  const [selectedClub, setSelectedClub] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeTab, setActiveTab] = useState('推荐');
  const [discussTab, setDiscussTab] = useState('社团安利');
  const [toast, setToast] = useState('');
  const [showInterestDropdown, setShowInterestDropdown] = useState(false);
  
  const [userProfile, setUserProfile] = useState({ 
    name: '张同学', 
    gender: '男', 
    hobbies: ['摄影', '编程'], 
    bio: '一个热爱生活的人。' 
  });
  const [applications, setApplications] = useState([]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const handleApply = (club) => {
    if (applications.find(a => a.id === club.id)) {
      showToast("已经申请过该社团啦！");
      return;
    }
    setApplications([{ ...club, status: '审核中', applyTime: new Date().toLocaleDateString() }, ...applications]);
    showToast("申请成功！已同步至个人中心");
  };

  const openBlindBox = () => {
    const random = CLUB_DATA[Math.floor(Math.random() * CLUB_DATA.length)];
    setSelectedClub(random);
    setView('blindBox');
  };

  const toggleHobby = (hobby) => {
    const newHobbies = userProfile.hobbies.includes(hobby)
      ? userProfile.hobbies.filter(h => h !== hobby)
      : [...userProfile.hobbies, hobby];
    setUserProfile({ ...userProfile, hobbies: newHobbies });
  };

  const filteredClubs = activeTab === '推荐' 
    ? CLUB_DATA.filter(c => c.likes >= 400).sort((a, b) => b.likes - a.likes)
    : CLUB_DATA.filter(c => c.category === activeTab);

  return (
    <div className="min-h-screen bg-[#F6F7FA] text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-600">
      
      {/* --- 顶部导航栏 --- */}
      <nav className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex justify-between h-20 items-center">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setView('home')}>
            <div className="bg-indigo-600 p-2 rounded-2xl text-white shadow-xl shadow-indigo-200 group-hover:rotate-12 transition-transform duration-500">
              <Sparkles size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-indigo-600 uppercase italic">UniMatch</span>
          </div>
          <div className="flex space-x-2 md:space-x-12">
            {['发现社团', '交流讨论', '个人中心'].map((nav, idx) => {
              const viewMap = ['home', 'discussion', 'profile'];
              const isActive = view === viewMap[idx] || (view === 'clubDetail' && viewMap[idx] === 'home') || (view === 'postDetail' && viewMap[idx] === 'discussion');
              return (
                <button key={nav} onClick={() => setView(viewMap[idx])} className={`px-1 py-2 text-sm font-black transition relative ${isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-indigo-600'}`}>
                  {nav}
                  {isActive && <div className="absolute -bottom-1 left-0 right-0 h-1 bg-indigo-600 rounded-full animate-in zoom-in"></div>}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-10">
        
        {/* --- 1. 发现社团视图 --- */}
        {view === 'home' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex space-x-3 mb-12 overflow-x-auto pb-4 no-scrollbar">
              {['推荐', '运动', '科技', '舞蹈', '艺术', '思辨'].map(tab => (
                <button 
                  key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all duration-300 ${activeTab === tab ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200 -translate-y-1' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100 shadow-sm'}`}
                >
                  {tab === '推荐' && <Trophy size={14} className="mr-2 inline" />} {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredClubs.map(club => (
                <div key={club.id} onClick={() => { setSelectedClub(club); setView('clubDetail'); }} className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer group border border-gray-100 flex flex-col h-full">
                  <div className="h-64 relative overflow-hidden">
                    <SafeImage src={club.image} alt={club.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" />
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] border border-white">
                      {club.category}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-black text-gray-900 leading-tight">{club.name}</h3>
                      <div className="flex items-center text-pink-500 bg-pink-50 px-3 py-1.5 rounded-xl text-xs font-black"><Heart size={14} className="mr-1" fill="currentColor"/>{club.likes}</div>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow line-clamp-2">{club.description}</p>
                    <div className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform">查看详情 ➔</div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={openBlindBox} className="fixed bottom-12 right-12 w-20 h-20 bg-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 hover:rotate-12 transition-all z-50 border-[6px] border-white active:scale-95 group">
              <Sparkles size={32} />
              <div className="absolute -top-14 right-0 bg-gray-900 text-white text-[10px] font-black px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl tracking-widest">开启神秘盲盒</div>
            </button>
          </div>
        )}

        {/* --- 2. 社团详情页 --- */}
        {view === 'clubDetail' && selectedClub && (
          <div className="animate-in fade-in slide-in-from-right duration-500 max-w-4xl mx-auto pb-20">
             <button onClick={() => setView('home')} className="flex items-center text-gray-400 font-black mb-8 hover:text-indigo-600 transition tracking-widest text-[10px] uppercase">
              <ChevronLeft size={20} className="mr-2"/> 返回探索列表
            </button>
            <div className="bg-white rounded-[60px] overflow-hidden shadow-2xl border border-gray-100">
              <div className="relative h-[500px]">
                <SafeImage src={selectedClub.image} alt={selectedClub.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-12 left-12 text-white">
                   <span className="bg-indigo-600 px-5 py-2 rounded-full text-xs font-black uppercase tracking-[0.2em]">{selectedClub.category}</span>
                   <h1 className="text-6xl font-black mt-6 tracking-tighter">{selectedClub.name}</h1>
                </div>
              </div>
              <div className="p-16">
                <div className="flex space-x-12 mb-12 py-8 border-y border-gray-50 items-center">
                   <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">关注人数</p><p className="text-2xl font-black text-indigo-600">{selectedClub.likes} 位关注</p></div>
                   <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">活动频率</p><p className="text-2xl font-black text-gray-800">每周一次</p></div>
                   <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">入会门槛</p><p className="text-2xl font-black text-gray-800">零基础友好</p></div>
                </div>
                <p className="text-gray-500 leading-loose text-xl font-medium mb-16">{selectedClub.detail}</p>
                <div className="flex space-x-6">
                  <button onClick={() => handleApply(selectedClub)} className="flex-grow bg-indigo-600 text-white py-8 rounded-[30px] font-black text-2xl hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition active:scale-[0.98]">
                    确认申请加入
                  </button>
                  <button className="px-10 border-2 border-gray-100 rounded-[30px] text-gray-300 hover:text-pink-500 transition duration-300"><Heart size={36} /></button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- 3. 盲盒模式 --- */}
        {view === 'blindBox' && selectedClub && (
          <div className="flex flex-col items-center justify-center py-6 animate-in zoom-in duration-500">
            <h2 className="text-4xl font-black mb-12 italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">社团盲盒开启</h2>
            <div className="relative w-[380px] h-[560px] bg-white rounded-[60px] shadow-2xl overflow-hidden border-[16px] border-white ring-1 ring-gray-100">
              <SafeImage src={selectedClub.image} alt={selectedClub.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
                <span className="text-indigo-400 text-[10px] font-black tracking-widest uppercase">{selectedClub.category}</span>
                <h3 className="text-4xl font-black mt-3 leading-tight">{selectedClub.name}</h3>
                <p className="text-white/60 text-sm mt-5 font-medium leading-relaxed line-clamp-2">{selectedClub.description}</p>
              </div>
            </div>
            <div className="flex space-x-10 mt-14">
              <button onClick={() => { setSelectedClub(CLUB_DATA[Math.floor(Math.random() * CLUB_DATA.length)]); }} className="w-22 h-22 bg-white rounded-full shadow-2xl flex items-center justify-center text-gray-300 hover:text-red-500 hover:scale-110 transition-all duration-500 p-6 border border-gray-50">
                <PlusCircle className="rotate-45" size={40} />
              </button>
              <button onClick={() => setView('clubDetail')} className="w-22 h-22 bg-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition duration-300 p-6">
                <Heart fill="currentColor" size={40} />
              </button>
            </div>
            <button onClick={() => setView('home')} className="mt-16 text-gray-400 text-[10px] font-black tracking-[0.3em] uppercase hover:text-indigo-600 transition underline underline-offset-8">取消并返回</button>
          </div>
        )}

        {/* --- 4. 交流讨论 --- */}
        {view === 'discussion' && (
          <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-black tracking-tight mb-2">交流讨论</h2>
                <p className="text-gray-400 font-bold text-sm tracking-widest uppercase">社区讨论与话题</p>
              </div>
              <button onClick={() => showToast("功能上线中，敬请期待")} className="bg-indigo-600 text-white px-10 py-4 rounded-full font-black text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition flex items-center">
                <Send size={16} className="mr-2" /> 发布新帖子
              </button>
            </div>
            
            <div className="flex space-x-12 border-b mb-10 overflow-x-auto no-scrollbar">
              {['社团安利', '社团避雷', '我有问题'].map(tab => (
                <button 
                  key={tab} onClick={() => setDiscussTab(tab)}
                  className={`pb-5 text-sm font-black transition relative whitespace-nowrap ${discussTab === tab ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {tab}
                  {discussTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-full"></div>}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6">
              {MOCK_POSTS.filter(p => p.category === discussTab).map(post => (
                <div 
                  key={post.id} onClick={() => { setSelectedPost(post); setView('postDetail'); }}
                  className="bg-white p-10 rounded-[36px] shadow-sm border border-gray-50 hover:border-indigo-100 cursor-pointer transition-all duration-500 group"
                >
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-400 text-xs font-black ring-4 ring-white shadow-sm">U</div>
                    <div>
                      <span className="text-xs font-black text-gray-900 uppercase tracking-widest">{post.author}</span>
                      <span className="mx-2 text-gray-200">•</span>
                      <span className="text-xs font-bold text-gray-300">{post.time}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black mb-4 group-hover:text-indigo-600 transition leading-tight">{post.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-8 leading-relaxed font-medium">{post.content}</p>
                  <div className="flex items-center space-x-6 text-gray-300 text-xs font-black uppercase tracking-widest">
                    <span className="flex items-center"><MessageSquare size={16} className="mr-2" /> 42 回复</span>
                    <span className="flex items-center"><Heart size={16} className="mr-2" /> 128 点赞</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- 5. 帖子详情 --- */}
        {view === 'postDetail' && selectedPost && (
          <div className="max-w-3xl mx-auto bg-white rounded-[50px] p-16 shadow-sm animate-in slide-in-from-bottom duration-500 border border-gray-50">
            <button onClick={() => setView('discussion')} className="flex items-center text-gray-400 font-black mb-12 hover:text-indigo-600 tracking-widest text-[10px] uppercase">
              <ChevronLeft size={20} className="mr-2"/> 返回社区
            </button>
            <div className="flex items-center space-x-5 mb-12">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg italic">U</div>
              <div>
                <div className="font-black text-2xl text-gray-900">{selectedPost.author}</div>
                <div className="text-[10px] text-indigo-500 font-black uppercase tracking-[0.2em] mt-1">认证会员</div>
              </div>
            </div>
            <h1 className="text-4xl font-black mb-10 leading-tight text-gray-900">{selectedPost.title}</h1>
            <div className="text-gray-500 leading-loose text-xl font-medium space-y-8 pb-12 border-b">
              <p>{selectedPost.content}</p>
              <p>评论区：<br/>学长A: 确实，我们欢迎零基础但有毅力的同学！<br/>同学B: 建议提前准备好自我介绍，哪怕是兴趣相关的也行。</p>
            </div>
            <div className="mt-12 flex justify-between">
              <button className="flex items-center space-x-2 text-pink-500 font-black uppercase tracking-widest text-xs"><Heart size={20} fill="currentColor"/> 1.5k</button>
              <button className="text-gray-300 hover:text-indigo-600 transition"><Share2 size={24}/></button>
            </div>
          </div>
        )}

        {/* --- 6. 个人中心 --- */}
        {view === 'profile' && (
          <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20">
            <div className="bg-white p-14 rounded-[60px] shadow-sm flex flex-col items-center text-center border border-gray-50 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
              <div className="w-32 h-32 bg-indigo-600 rounded-[40px] flex items-center justify-center text-white text-5xl font-black mb-6 shadow-2xl group-hover:rotate-6 transition-transform">
                {userProfile.name[0]}
              </div>
              <h2 className="text-5xl font-black text-gray-900 tracking-tighter">{userProfile.name}</h2>
              <p className="text-gray-400 mt-3 font-bold uppercase tracking-[0.3em] text-[10px]">校园达人 · 会员等级 L12</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* 左侧：编辑资料 */}
              <div className="bg-white p-12 rounded-[50px] shadow-sm border border-gray-50">
                <h3 className="text-2xl font-black mb-10 text-indigo-600 flex items-center">
                  <UserCircle className="mr-3" size={28} /> 编辑个人资料
                </h3>
                <div className="space-y-10">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">用户昵称</label>
                    <input type="text" className="w-full bg-gray-50 px-6 py-5 rounded-3xl font-black border-none focus:ring-4 focus:ring-indigo-100 outline-none transition text-lg" 
                      value={userProfile.name} onChange={e => setUserProfile({...userProfile, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">性别选择</label>
                    <div className="flex p-2 bg-gray-50 rounded-3xl space-x-2">
                      {['男', '女', '保密'].map(g => (
                        <button key={g} onClick={() => setUserProfile({...userProfile, gender: g})} className={`flex-grow py-4 rounded-2xl font-black transition-all ${userProfile.gender === g ? 'bg-indigo-600 text-white shadow-xl' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}>{g}</button>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">兴趣爱好 (多选)</label>
                    <div 
                      onClick={() => setShowInterestDropdown(!showInterestDropdown)}
                      className="w-full bg-gray-50 px-6 py-4 rounded-3xl font-black border-none cursor-pointer flex flex-wrap gap-2 items-center min-h-[64px]"
                    >
                      {userProfile.hobbies.length === 0 ? <span className="text-gray-300 font-bold">请选择你的兴趣爱好...</span> : 
                        userProfile.hobbies.map(h => (
                          <span key={h} className="bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-xs flex items-center group">
                            {h} <X size={12} className="ml-2 hover:text-red-300" onClick={(e) => { e.stopPropagation(); toggleHobby(h); }} />
                          </span>
                        ))
                      }
                      <ChevronDown size={20} className={`ml-auto text-gray-400 transition ${showInterestDropdown ? 'rotate-180' : ''}`} />
                    </div>
                    {showInterestDropdown && (
                      <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-3xl shadow-2xl border p-6 grid grid-cols-3 gap-3 z-20 animate-in fade-in slide-in-from-top-2">
                        {INTEREST_OPTIONS.map(opt => (
                          <button key={opt} onClick={() => toggleHobby(opt)} className={`py-3 rounded-xl text-xs font-black transition ${userProfile.hobbies.includes(opt) ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>{opt}</button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">个人简介</label>
                    <textarea rows="3" className="w-full bg-gray-50 px-6 py-5 rounded-3xl font-black border-none focus:ring-4 focus:ring-indigo-100 outline-none transition resize-none text-lg" 
                      value={userProfile.bio} onChange={e => setUserProfile({...userProfile, bio: e.target.value})} placeholder="向大家介绍下自己吧..." />
                  </div>
                  <button onClick={() => showToast('个人资料已保存！')} className="w-full bg-gray-900 text-white py-6 rounded-[30px] font-black shadow-2xl hover:bg-black transition active:scale-[0.98] uppercase tracking-[0.3em] text-sm">保存修改</button>
                </div>
              </div>

              {/* 右侧：申请进度 */}
              <div className="bg-white p-12 rounded-[50px] shadow-sm border border-gray-50 h-full flex flex-col">
                <h3 className="text-2xl font-black mb-10 text-indigo-600 flex items-center">
                  <ClipboardList className="mr-3" size={28} /> 申请进度跟踪
                </h3>
                <div className="flex-grow">
                  {applications.length === 0 ? (
                    <div className="py-24 flex flex-col items-center justify-center text-center">
                      <div className="w-24 h-24 bg-gray-50 rounded-[36px] flex items-center justify-center text-gray-200 mb-8"><ClipboardList size={48} /></div>
                      <p className="font-black text-gray-300 text-xl tracking-tighter mb-8 uppercase">暂无申请记录</p>
                      <button onClick={() => setView('home')} className="bg-indigo-600 text-white px-10 py-5 rounded-[24px] font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition flex items-center">
                        <PlusCircle size={20} className="mr-2" /> 立即申请
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {applications.map(app => (
                        <div key={app.id} className="p-8 bg-gray-50 rounded-[36px] flex justify-between items-center border border-gray-100 group hover:border-indigo-100 transition duration-500">
                          <div className="flex items-center space-x-5">
                             <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-sm text-indigo-600 font-black text-2xl border border-gray-50">{app.name[0]}</div>
                             <div>
                                <h4 className="font-black text-xl text-gray-900">{app.name}</h4>
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">申请于 {app.applyTime}</p>
                             </div>
                          </div>
                          <div className="px-6 py-2 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest ring-4 ring-white">
                             {app.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* --- 全局 Toast --- */}
      {toast && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-500">
          <div className="bg-gray-900/95 backdrop-blur-xl text-white px-12 py-5 rounded-[30px] shadow-2xl flex items-center space-x-3 border border-gray-800">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black tracking-[0.3em] uppercase">{toast}</span>
          </div>
        </div>
      )}

      {/* 底部 TabBar - 仅手机端可见 */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 bg-gray-900/90 backdrop-blur-2xl rounded-[32px] p-4 flex justify-around shadow-2xl z-50 border border-white/10">
        {[Home, MessageSquare, User].map((Icon, idx) => {
          const viewMap = ['home', 'discussion', 'profile'];
          return (
            <button key={idx} onClick={() => setView(viewMap[idx])} className={`p-4 rounded-2xl transition ${view === viewMap[idx] ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}>
              <Icon size={24} />
            </button>
          )
        })}
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-in { animation: fade-in 0.5s ease-out; }
      `}</style>
    </div>
  );
}