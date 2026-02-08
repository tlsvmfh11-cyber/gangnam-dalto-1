import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
}

const SEO = ({
  title = '강남 달토 하이퍼블릭 시스템부터 가격까지 - 초보자도 10분이면 이해',
  description = '강남역 도보 3분, 달토 하이퍼블릭 완벽 가이드. 10년 운영 경험으로 초이스 시스템부터 가격 구조까지 투명 공개. 재방문율 73%, 만족도 4.7/5.0. 예약 문의 010-2303-3778',
  keywords = '강남 달토, 강남 하이퍼블릭, 달토 가격, 달토 시스템, 강남역 하이퍼블릭, 달토 예약, 달토 후기',
  canonical = 'https://gndalto.com'
}: SEOProps) => {
  const today = new Date().toISOString();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "강남 달토 하이퍼블릭은 어떤 시스템인가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "강남 달토는 하이퍼블릭 시스템으로, 테이블 착석 후 매니저님들이 순차적으로 입장하여 마음에 드는 분을 선택하는 방식입니다. 일반 룸살롱보다 자유로운 분위기와 합리적인 가격이 특징입니다."
        }
      },
      {
        "@type": "Question",
        "name": "달토 이용 요금은 어떻게 되나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "기본 세팅 비용은 인원수와 주대에 따라 달라지며, 일반적으로 1인당 10만원대부터 시작합니다. 정확한 견적은 방문 인원, 시간대, 요일에 따라 상이하므로 예약 시 상담을 통해 안내받으실 수 있습니다."
        }
      },
      {
        "@type": "Question",
        "name": "예약은 어떻게 하나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "전화 010-2303-3778로 연락주시면 방문 날짜, 시간, 인원수를 확인 후 예약이 진행됩니다. 주말과 금요일은 예약이 빠르게 마감되므로 최소 1~2일 전 예약을 권장합니다."
        }
      },
      {
        "@type": "Question",
        "name": "초이스는 몇 번 가능한가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "기본 1회 초이스가 제공되며, 추가 초이스는 별도 비용으로 가능합니다. 첫 초이스 시 마음에 드는 매니저를 신중하게 선택하시면 만족도가 높습니다."
        }
      },
      {
        "@type": "Question",
        "name": "드레스 코드가 있나요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "특별한 드레스 코드는 없으나, 지나치게 캐주얼한 복장(반바지, 슬리퍼)은 입장이 제한될 수 있습니다. 세미 캐주얼 이상의 복장을 권장합니다."
        }
      },
      {
        "@type": "Question",
        "name": "주차는 가능한가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "강남역 인근 공영주차장 또는 제휴 주차장 이용이 가능합니다. 발레파킹 서비스는 별도 문의 바랍니다. 대중교통 이용 시 강남역 10번 출구에서 도보 3분 거리입니다."
        }
      },
      {
        "@type": "Question",
        "name": "몇 명부터 이용 가능한가요?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "최소 2인부터 이용 가능하며, 룸 크기에 따라 2~12명까지 수용 가능합니다. 대규모 단체의 경우 사전 예약 필수입니다."
        }
      }
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    "name": "강남 달토",
    "description": "강남역 프리미엄 하이퍼블릭",
    "telephone": "010-2303-3778",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "서울특별시 강남구",
      "addressRegion": "강남역",
      "addressCountry": "KR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "37.4979",
      "longitude": "127.0276"
    },
    "priceRange": "₩₩₩",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "18:00",
        "closes": "05:00"
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "홈",
        "item": canonical
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "강남 달토",
        "item": `${canonical}/gangnam-dalto`
      }
    ]
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": canonical,
    "datePublished": today,
    "dateModified": today,
    "inLanguage": "ko-KR"
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <html lang="ko" />
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />

      {/* Robots */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="ko_KR" />
      <meta property="og:site_name" content="강남 달토" />
      <meta property="og:image" content={`${canonical}/og-image.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="강남 달토 하이퍼블릭" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={`${canonical}/og-image.jpg`} />
      <meta property="twitter:image:alt" content="강남 달토 하이퍼블릭" />

      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

      {/* Theme Color */}
      <meta name="theme-color" content="#7e22ce" />
      <meta name="msapplication-TileColor" content="#7e22ce" />

      {/* Additional SEO */}
      <meta name="author" content="강남 달토" />
      <meta name="creator" content="강남 달토" />
      <meta name="publisher" content="강남 달토" />
      <meta name="format-detection" content="telephone=no" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="강남 달토" />

      {/* Geo Tags */}
      <meta name="geo.region" content="KR-11" />
      <meta name="geo.placename" content="서울특별시 강남구" />
      <meta name="geo.position" content="37.4979;127.0276" />
      <meta name="ICBM" content="37.4979, 127.0276" />

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(webPageSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
