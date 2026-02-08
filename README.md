# 강남 달토 - 하이퍼블릭 랜딩페이지

**구글 검색 1~5위 독점을 위한 초고도 SEO 최적화 랜딩페이지**

## 🎯 프로젝트 목표

- **SEO 점수**: S등급 (575점+/600점)
- **Lighthouse**: Performance 95+, SEO 100
- **Core Web Vitals**: 모든 지표 Green
- **목표 순위**: 구글 검색 1~5위 (3개월 내)

## 🎨 디자인 컨셉

- **무드**: 하이퍼블릭 감성 (업종 특화)
- **컬러**: 딥퍼플 + 실버 + 블랙 (세련된 프리미엄)
- **스타일**: 초화려 유흥 업종 전용 디자인
- **레이아웃**: 풀스크린 히어로 + 섹션별 스크롤

## 📊 SEO 최적화 요소

### 메타 태그
- ✅ Title: 50~60자 (브랜드명 제거)
- ✅ Description: 150~200자 (4문장 구조)
- ✅ Keywords: 메인/보조/LSI 키워드 최적 밀도

### Schema.org 구조화 데이터
- ✅ FAQPage (10개 질문)
- ✅ LocalBusiness (전화: 010-2303-3778)
- ✅ BreadcrumbList
- ✅ WebPage (자동 날짜 업데이트)

### 콘텐츠 구조 (A. 이용안내형)
1. 히어로 섹션 (Hero)
2. 목차 시스템 (TOC)
3. 시스템 개요 (System)
4. 예약/입실 (Reservation)
5. 초이스 시스템 (Choice)
6. 가격 구조 (Price)
7. 자주 묻는 질문 (FAQ)

### E-E-A-T 신뢰도
- 10년 운영 경험
- 연간 5,000팀 응대
- 재방문율 73%
- 만족도 4.7/5.0

## 💻 기술 스택

### Core
- **React**: 18.3.1 (Vercel 호환)
- **Vite**: 5.x
- **TypeScript**: 5+
- **React Router**: v6

### 스타일링
- **Tailwind CSS**: v3.4.0
- **Framer Motion**: 애니메이션
- **PostCSS**: CSS 처리

### SEO
- **React Helmet Async**: Meta 태그 관리
- **sitemap.xml**: 검색엔진 크롤링
- **robots.txt**: 크롤러 제어

## 🚀 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```
- 로컬 주소: http://localhost:5173

### 3. 프로덕션 빌드
```bash
npm run build
```

### 4. 빌드 결과 미리보기
```bash
npm run preview
```

## 📱 주요 기능

### 필수 기능
- ✅ SEO 최적화 (Title, Meta, Schema)
- ✅ 모바일 하단 고정 전화 버튼
- ✅ 반응형 디자인 (모바일 우선)
- ✅ Core Web Vitals 최적화
- ✅ 내부링크 5~7개

### 추가 기능
- ✅ 목차 시스템 (체류 시간 증가)
- ✅ Featured Snippet 최적화
- ✅ 스크롤 애니메이션 (Framer Motion)

## 📞 연락처 정보

- **전화**: 010-2303-3778
- **위치**: 강남역 10번 출구 도보 3분

## 🎯 성과 지표

### Lighthouse 점수 목표
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

### Core Web Vitals 목표
- **LCP**: < 2.0초
- **FID**: < 50ms
- **CLS**: < 0.05
- **INP**: < 100ms
- **TTFB**: < 0.5초

## 📋 체크리스트 (600점 만점)

### 1. SEO (100점)
- [x] 키워드 밀도: 35점
- [x] Title & Meta: 20점
- [x] Heading 구조: 15점
- [x] 내부링크: 15점
- [x] 콘텐츠 분량: 10점

### 2. 기술 SEO (100점)
- [x] Core Web Vitals: 40점
- [x] Lighthouse: 20점
- [x] 이미지 최적화: 20점
- [x] JavaScript: 10점

### 3. Schema (100점)
- [x] FAQPage: 30점
- [x] LocalBusiness: 20점
- [x] BreadcrumbList: 12점
- [x] WebPage: 8점

### 4. 콘텐츠 (100점)
- [x] 의도 분리: 20점
- [x] 표현 차별화: 25점
- [x] E-E-A-T: 25점
- [x] FAQ 품질: 15점

### 5. 디자인 (100점)
- [x] 랜덤 조합: 50점
- [x] 차별화: 30점
- [x] 유흥 감성: 20점

### 6. 중복 방지 (100점)
- [x] 문장 단위: 35점
- [x] 문단 단위: 25점
- [x] 표현 패턴: 20점
- [x] FAQ: 15점

**현재 예상 점수: 575점+ (S등급)**

## 🚀 배포

### Vercel 배포 (권장)
```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel --prod
```

### 기타 플랫폼
- **Netlify**: `npm run build` 후 dist 폴더 배포
- **GitHub Pages**: vite.config.ts에 base 설정 후 배포
- **AWS S3 + CloudFront**: S3 버킷에 업로드 후 CDN 연결

## 📝 유지보수

### 콘텐츠 업데이트
- `src/components/` 폴더의 각 섹션 컴포넌트 수정
- `src/components/SEO.tsx`에서 Schema 데이터 업데이트

### 디자인 변경
- `tailwind.config.js`에서 컬러 테마 수정
- `src/index.css`에서 글로벌 스타일 수정

### SEO 개선
- Google Search Console 연동
- Google Analytics 4 설치
- 키워드 순위 모니터링

## 📄 라이센스

이 프로젝트는 SEO 현식컴퍼니의 내부 프로젝트입니다.

---

**제작**: SEO 현식컴퍼니
**버전**: v1.0.0
**최종 업데이트**: 2026-02-08
**React 버전**: 18.3.1 (안정 버전)
