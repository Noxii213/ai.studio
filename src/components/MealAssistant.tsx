import React, { useState } from 'react';
import { Sparkles, Calendar, AlertTriangle, MessageSquare, ShieldCheck, HeartPulse, User } from 'lucide-react';
import { MEALS_DATA } from '../data';
import { Meal } from '../types';

export default function MealAssistant() {
  const [selectedDay, setSelectedDay] = useState<string>('mon');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [chatbotMessages, setChatbotMessages] = useState<Array<{ sender: 'user' | 'ai', text: string }>>([
    { sender: 'ai', text: "안녕하세요! 박시후가 개발한 지능형 급식 도우미 AI입니다. 오늘 급식 식단의 영양 가치를 분석하거나 칼로리 상담을 진행해 드립니다. 질문을 입력해 보세요!" }
  ]);
  const [userInput, setUserInput] = useState('');

  const activeMeal = MEALS_DATA.find(m => m.id === selectedDay) || MEALS_DATA[0];

  // Helper trigger allergens
  const allergenList = [
    { name: '밀 (Wheat)', keyword: ['돈까스', '부침개', '떡볶이', '짜장', '우동', '만두'] },
    { name: '우유 (Milk)', keyword: ['치즈', '크림', '우유', '버터'] },
    { name: '난류 (Egg)', keyword: ['돈까스', '전', '구이', '튀김'] },
    { name: '대두 (Soy)', keyword: ['두부', '된장', '간장', '조림'] },
    { name: '조개류/해물', keyword: ['미역', '순두부', '해물', '임연수'] }
  ];

  const detectedAllergensForToday = allergenList.filter(allItem => {
    return activeMeal.menu.some(menuItem => 
      allItem.keyword.some(kw => menuItem.includes(kw))
    );
  }).map(a => a.name);

  // Trigger allergen alert
  const hasTriggeredAllergen = allergies.some(al => 
    detectedAllergensForToday.some(det => det.startsWith(al.split(' ')[0]))
  );

  const toggleAllergy = (name: string) => {
    if (allergies.includes(name)) {
      setAllergies(allergies.filter(a => a !== name));
    } else {
      setAllergies([...allergies, name]);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsg = userInput;
    setChatbotMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setUserInput('');

    // AI Response generation simulating the dietitian assistant
    setTimeout(() => {
      let aiResponse = "";
      const lowerMsg = userMsg.toLowerCase();

      if (lowerMsg.includes('추천') || lowerMsg.includes('오늘') || lowerMsg.includes('메뉴')) {
        aiResponse = `오늘(${activeMeal.dayOfWeek})의 메뉴인 [${activeMeal.menu.slice(0,3).join(', ')}] 등은 총 ${activeMeal.kcals}kcal이며, 단백질 함량이 ${activeMeal.nutrients.protein}로 매우 영양가 높은 조합입니다. 특히 ${activeMeal.specialTag} 태그에 부합하도록 영양 균형이 맞추어져 있습니다.`;
      } else if (lowerMsg.includes('알레르기') || lowerMsg.includes('알러지')) {
        aiResponse = `현재 감지 필터에 의하면 오늘 식단에는 [${detectedAllergensForToday.join(', ')}] 성분이 들어 있을 가능성이 높습니다. 급식실 조리 상황에 따라 달라질 수 있으니 알러지 팔찌나 명패를 반드시 지참해 주세요.`;
      } else if (lowerMsg.includes('칼로리') || lowerMsg.includes('다이어트') || lowerMsg.includes('kcal')) {
        aiResponse = `오늘 식단은 ${activeMeal.kcals}kcal 수준입니다. 고등학생 하루 권장 섭취 열량(약 2500kcal)의 약 1/3을 고르게 충족합니다. 가벼운 유산소 운동(약 30분)으로 칼로리를 이상적으로 소비하실 수 있습니다.`;
      } else {
        aiResponse = `지능형 급식 도우미 AI 추천 의견: 현재 검토 중인 ${activeMeal.dayOfWeek} 식단은 비타민B군과 무기질이 가득 포함되어 있어, 고도의 학업 집중력을 요구하는 수험생 및 고등학생 여러분의 두뇌 활성화를 돕도록 설계되었습니다.`;
      }

      setChatbotMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    }, 800);
  };

  return (
    <div id="meal-assistant-view" className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-24 pb-20 animate-fade-in text-left">
      
      {/* Banner Pill */}
      <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold tracking-widest uppercase mb-4">
        INNOVATIVE SOLUTION
      </span>

      {/* Header */}
      <h1 className="text-3xl sm:text-5xl font-black text-primary tracking-tight leading-tight mb-4 text-glow">
        지능형 급식 도우미
      </h1>
      <p className="text-on-surface-variant text-sm sm:text-base max-w-3xl leading-relaxed mb-12">
        교내 급식 데이터베이스와 영양 분석 알고리즘을 연계하여 개발한 스마트 융합 식단 시스템 가상 데모입니다. 
        요일을 선택하고 알레르기 수동 제어 필터 및 AI 피드백 챗봇과 소통해 보세요.
      </p>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 col: Meal Info and Nutrition Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Weekday Selection Tab */}
          <div className="bg-white p-4 rounded-xl border border-outline-variant/30 flex flex-wrap gap-1 shadow-sm">
            {MEALS_DATA.map(meal => (
              <button
                id={`day-tab-${meal.id}`}
                key={meal.id}
                onClick={() => setSelectedDay(meal.id)}
                className={`flex-1 min-w-[80px] py-3 rounded-lg text-xs font-bold transition-all transform active:scale-95 cursor-pointer ${
                  selectedDay === meal.id 
                    ? 'bg-primary text-white shadow-md shadow-primary/25 scale-[1.01]' 
                    : 'bg-white text-on-surface-variant hover:bg-surface-container'
                }`}
              >
                {meal.dayOfWeek}
              </button>
            ))}
          </div>

          {/* Active Meal Card Information */}
          <div className="bg-white rounded-2xl border border-outline-variant/30 p-8 shadow-sm text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Calendar className="w-5 h-5 animate-pulse-slow" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-on-surface">{activeMeal.dayOfWeek} 추천 식단</h3>
                  <p className="text-[11px] text-on-surface-variant leading-none mt-1">{activeMeal.date}</p>
                </div>
              </div>
              <span className="px-3.5 py-1 bg-primary text-white text-xs font-bold rounded-full shadow-sm">
                {activeMeal.specialTag}
              </span>
            </div>

            {/* Menu List bullet matching mockup */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              {activeMeal.menu.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 bg-surface-container-low hover:bg-primary/5 rounded-xl border border-outline-variant/10 text-xs font-bold text-on-surface-variant transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Emergency Allergen Warning UI matching smart detection */}
            {hasTriggeredAllergen ? (
              <div id="allergen-danger-alert" className="bg-red-50 text-red-700 text-xs font-bold p-4 rounded-xl flex items-start gap-2 border border-red-200 animate-pulse mt-4">
                <AlertTriangle className="w-5 h-5 shrink-0 text-red-600" />
                <div>
                  <p className="text-[13px] font-black">집중 주의 알레르기 성분 유입 감지!</p>
                  <p className="font-medium text-red-600/90 mt-1">
                    선택하신 알레르기 목록 성분이 오늘의 식단({detectedAllergensForToday.join(', ')})에 포함되어 있습니다. 배식 시 각별한 주의 바랍니다.
                  </p>
                </div>
              </div>
            ) : (
              <div id="allergen-safe-alert" className="bg-emerald-50 text-emerald-800 text-xs font-bold p-4 rounded-xl flex items-center gap-2 border border-emerald-200 mt-4">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="text-[13px] font-black">식단 내 알레르기 관심 필터 통과</p>
                  <p className="font-medium text-emerald-700/90 mt-0.5">
                    설정하신 개인 알레르기 성분이 검출되지 않았습니다. 편안한 급식을 즐길 수 있습니다.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Calorie Speedometer Gauge & Detailed Progress Bar */}
          <div className="bg-white rounded-2xl border border-outline-variant/30 p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <HeartPulse className="w-6 h-6 text-primary" />
              <h3 className="text-lg font-black">실시간 칼로리 및 영양 분석</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              
              {/* Circular Simulated Gauge */}
              <div className="flex flex-col items-center justify-center p-4 border-r border-outline-variant/20">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  {/* Gauge Ring */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" className="stroke-surface-container fill-none" strokeWidth="8"/>
                    <circle cx="50" cy="50" r="40" className="stroke-primary fill-none transition-all duration-1000" strokeWidth="8"
                      strokeDasharray={`${(activeMeal.kcals / 1000) * 251} 251`}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-2xl font-black text-primary">{activeMeal.kcals}</p>
                    <p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">KCAL</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-on-surface-variant mt-2">일일 권장 기준 30% 충족</span>
              </div>

              {/* Progress Bars */}
              <div className="md:col-span-2 space-y-4 text-left">
                {/* Protein */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1">
                    <span>단백질 (Protein)</span>
                    <span className="text-primary">{activeMeal.nutrients.protein} (권장 110%)</span>
                  </div>
                  <div className="w-full bg-surface-container h-2.5 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
                  </div>
                </div>

                {/* Carbohydrates */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1">
                    <span>탄수화물 (Carbs)</span>
                    <span>{activeMeal.nutrients.carbs} (권장 78%)</span>
                  </div>
                  <div className="w-full bg-surface-container h-2.5 rounded-full overflow-hidden">
                    <div className="bg-amber-600 h-full rounded-full transition-all duration-1000" style={{ width: '70%' }}></div>
                  </div>
                </div>

                {/* Fats */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant mb-1">
                    <span>지방 (Fat)</span>
                    <span>{activeMeal.nutrients.fat} (권장 65%)</span>
                  </div>
                  <div className="w-full bg-surface-container h-2.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: '55%' }}></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right 1 col: Allergens Preferences & Dynamic AI Counselor */}
        <div className="space-y-6">
          
          {/* Allergen Filters Board */}
          <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm text-left">
            <h3 className="text-sm font-black text-on-surface mb-3 flex items-center gap-1.5 uppercase">
              <span className="material-symbols-outlined text-sm text-primary">filter_alt</span>
              알레르기 개인화 필터
            </h3>
            <p className="text-[11px] text-on-surface-variant leading-relaxed mb-4">
              본인이 민감한 알레르기 유발 성분을 선택하세요. 지능형 리드가 오늘의 식단을 자동 검사하고 배식 배제 메시지를 출력합니다.
            </p>

            <div className="flex flex-wrap gap-2">
              {['대두', '밀', '난류', '우유', '조개류'].map(allName => {
                const isActive = allergies.includes(allName);
                return (
                  <button
                    id={`allergy-btn-${allName}`}
                    key={allName}
                    onClick={() => toggleAllergy(allName)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all active:scale-95 cursor-pointer flex items-center gap-1 ${
                      isActive 
                        ? 'bg-red-50 text-red-800 border-red-300 shadow-sm' 
                        : 'bg-white text-on-surface-variant border-outline-variant/30 hover:border-red-300'
                    }`}
                  >
                    <span>{allName}</span>
                    {isActive && <span className="text-[10px] text-red-500 font-extrabold">✕</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI Advisor Chatbot UI */}
          <div className="bg-white p-6 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col h-[400px] justify-between text-left">
            
            {/* Advisor header */}
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/20 shrink-0">
              <MessageSquare className="w-5 h-5 text-primary" />
              <div>
                <h3 className="text-xs font-black text-on-surface">AI Nutrition Advisor</h3>
                <p className="text-[10px] text-on-surface-variant leading-none">Powered by Student Algorithm</p>
              </div>
            </div>

            {/* Chats stream container */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 scrollbar-none">
              {chatbotMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-start gap-2 max-w-[85%] text-xs ${msg.sender === 'user' ? 'ml-auto flex-row-reverse text-right' : 'text-left'}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-surface-container text-primary'}`}>
                    {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`p-3 rounded-xl leading-relaxed font-medium ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-surface-container text-on-surface-variant rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Send form */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-3 border-t border-outline-variant/25 shrink-0">
              <input 
                id="chatbot-input"
                type="text"
                placeholder="'칼로리', '알레르기' 등 질문..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="flex-1 px-3 py-2 bg-surface-container border border-outline-variant/40 rounded-lg text-xs focus:outline-none focus:border-primary text-on-surface"
              />
              <button 
                id="send-chatbot-btn"
                type="submit"
                className="px-4 py-2 bg-primary hover:bg-primary-container text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Send
              </button>
            </form>

          </div>

        </div>

      </div>

    </div>
  );
}
