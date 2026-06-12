import React from 'react';
import { 
  Sparkles, 
  Brain, 
  Layers, 
  TrendingUp, 
  Award, 
  Github, 
  GraduationCap, 
  Plane, 
  ArrowUpRight 
} from 'lucide-react';
import { TabType } from '../types';

interface CareerProps {
  onNavigate: (tab: TabType) => void;
}

export default function Career({ onNavigate }: CareerProps) {
  return (
    <div id="career-view" className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-24 pb-20 animate-fade-in">
      
      {/* Hero Section */}
      <section className="mb-20">
        <div className="relative rounded-2xl overflow-hidden h-[400px] flex items-center p-8 sm:p-12 bg-on-surface">
          <div 
            className="absolute inset-0 opacity-40 bg-center bg-cover transition-transform duration-[10000ms] hover:scale-105" 
            style={{ 
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtgI5izFw1gnoVIEQ51LDfqngJakkwwEaME_QAMyBZaltrsRuvHBirSez85q_Kaj6TBZxJmrbbFHv1FmuaadS8eKMnupWWIXa8KeFNQ3T68UqBbK5jWgJY6OYFDVAzrDeVbAeDUDI20hOFCd0Uncbtn3zFchUuBAEQqSyVwiDIim7s-gaSNIOLbSyjurM_3TiCV47861ERzTPijuQfGVJrgRPf4DDXbMZLuFmddrrWJsQBSXZZ9aT9rtJiwz8WMTEqP-5_5B9sBpz-')" 
            }}
          />
          <div className="relative z-10 max-w-2xl text-left select-none">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-fixed-dim border border-primary/30 text-xs font-semibold tracking-wider mb-6 animate-pulse">
              진로 로드맵
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4 drop-shadow-md">
              Designing the Future<br />Through Technology
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-medium">
              공학적 사고와 창의적 열정으로 세상을 변화시키는 미래를 꿈꿉니다.
            </p>
          </div>
        </div>
      </section>

      {/* My Dream Section */}
      <section className="mb-24">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="w-full lg:w-1/3">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-8 h-8 text-primary animate-pulse" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">나의 꿈</h2>
            </div>
            <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
              단순한 기술자가 아닌, 기술의 사회적 가치를 이해하고 인간의 삶을 더 풍요롭게 만드는 시스템 설계자를 목표로 합니다.
            </p>
          </div>
          
          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Dream Card 1 */}
            <div className="group bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">인공지능 연구원</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                사용자의 의도를 깊이 있게 파악하고 개인화된 경험을 제공하는 초거대 언어 모델의 윤리적 적용을 연구합니다.
              </p>
            </div>

            {/* Dream Card 2 */}
            <div className="group bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">소프트웨어 아키텍트</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                확장 가능하고 견고한 시스템 구조를 설계하여, 기술적 부채를 최소화하고 지속 가능한 개발 환경을 조성합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps/Goals Section */}
      <section className="mb-24">
        <div className="bg-surface-container-low rounded-2xl p-8 sm:p-12 text-left">
          <div className="flex items-center gap-3 mb-10">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">단계별 목표</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Goal 01 */}
            <div className="relative flex flex-col gap-4">
              <span className="text-primary font-black text-5xl mb-2 opacity-30 select-none">01</span>
              <h4 className="text-lg font-bold text-primary">Academic Excellence</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                수학 및 컴퓨터 과학 기초 역량 강화 및 전공 심화 학습을 통한 학문적 토대 마련
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">Data Structure</span>
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">Linear Algebra</span>
              </div>
            </div>

            {/* Goal 02 */}
            <div className="relative flex flex-col gap-4">
              <span className="text-primary font-black text-5xl mb-2 opacity-30 select-none">02</span>
              <h4 className="text-lg font-bold text-primary">Technical Proficiency</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                다양한 오픈소스 프로젝트 참여 및 해커톤 수상을 통한 실전 개발 역량 확보
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">Python/C++</span>
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">Docker/AWS</span>
              </div>
            </div>

            {/* Goal 03 */}
            <div className="relative flex flex-col gap-4">
              <span className="text-primary font-black text-5xl mb-2 opacity-30 select-none">03</span>
              <h4 className="text-lg font-bold text-primary">Global Leadership</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                글로벌 커뮤니티와의 기술 교류를 통해 세계적인 엔지니어링 리더로 성장
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">IELTS 7.5+</span>
                <span className="px-3 py-1 bg-white rounded-full text-primary text-xs font-semibold border border-primary/10">Conference Speaker</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Bento Grid */}
      <section className="text-left">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">활동 내역</h2>
          </div>
          <button 
            onClick={() => onNavigate('meal-assistant')}
            className="text-primary font-semibold text-sm flex items-center gap-1.5 hover:underline group cursor-pointer"
          >
            <span>전체 보기</span>
            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[500px]">
          
          {/* Item 1: Large Featured Card (Intelligent Meal Assistant) */}
          <div 
            onClick={() => onNavigate('meal-assistant')}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-2xl border border-outline-variant/30 group cursor-pointer shadow-sm hover:shadow-lg transition-transform duration-300 hover:scale-[1.005]"
          >
            <img 
              alt="AI Hackathon" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDq_CVrV73o0QDGztV_pGUrkfW8pxVM9qebw0go3XOEWI4Ry_fes06CmTMCbsgQOZ7NovnPwuVJPzXXicHSrVMlV_bZXJt-uflDyvbOku0JP_DyNyzuwKB4esOILn_WigwiT8AyXuEbbNIvbgwRQH3X6xg3sfAl1Bd2AEv2zt6FeibosNzPNDciSic0IiuCB8lUZBgrB-UzSkL0WV42wnfnUD8o0W1oVnovmr-PTOWSEZL4oJJlb8ofn90QjcUlgUE37AJEFTIcjLii"
            />
            {/* Scrim Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
            
            {/* Content pinned to bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white text-left">
              <span className="px-3 py-1 rounded-full bg-primary text-[11px] font-extrabold mb-3 inline-block uppercase tracking-wider">
                2023 교내 AI 경진대회
              </span>
              <h3 className="text-xl sm:text-2xl font-black mb-2 flex items-center gap-2 group-hover:text-primary-fixed-dim transition-colors">
                대상 수상: 지능형 급식 도우미 설계
                <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-white/85 text-xs sm:text-sm leading-relaxed">
                교내 데이터베이스를 활용하여 학생들의 영양 균형과 선호도를 고려한 식단 추천 알고리즘을 개발했습니다.
              </p>
            </div>
          </div>

          {/* Item 2: Code (GitHub Open Source) */}
          <div className="md:col-span-1 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Github className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base mb-1.5">GitHub Open Source</h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                전 세계 개발자들과 소통하며 500+ 커밋 달성
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-outline-variant/20">
              <span className="text-primary font-semibold text-xs py-1 px-3 bg-primary/10 rounded-full">
                Contributed to React-Native
              </span>
            </div>
          </div>

          {/* Item 3: Academic Exploration (학문 탐구) */}
          <div className="md:col-span-1 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base mb-1.5">학문 탐구</h4>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                교내 정보 동아리 'Byte' 부장 역임 (2023-2024)
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-outline-variant/20">
              <span className="text-on-surface-variant text-xs font-medium">
                Information Club Byte Lead
              </span>
            </div>
          </div>

          {/* Item 4: Wide MIT Activity (Global Vision 2024) */}
          <div className="md:col-span-2 bg-primary-container text-on-primary-container p-6 sm:p-8 rounded-2xl flex items-center gap-6 justify-between hover:scale-[1.002] transition-transform shadow-sm">
            <div className="flex-1 text-left">
              <h4 className="font-extrabold text-lg sm:text-xl text-white mb-2">Global Vision 2024</h4>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                MIT Summer Program 수료 및 자율주행 드론 제어 로직 프로젝트 수행
              </p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20 select-none animate-pulse-slow">
              <Plane className="w-7 h-7 text-white" />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
