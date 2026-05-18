/* ════════════════════════════════════════════════════
   상견례 PPT — 데이터 관리 파일
   ────────────────────────────────────────────────────
   이 파일만 수정하시면 슬라이드에 자동 반영됩니다.

   ▸ 가족 멤버: members 배열에 자유롭게 추가/삭제
   ▸ 사진 페이지: photos 배열이 비면 페이지 자체가 숨겨짐
   ▸ 표지 사진: coverPhoto 가 비면 표지의 사진 영역 숨겨짐
   ▸ 결혼식처럼 강조하고 싶은 항목은 finale: true 추가
   ════════════════════════════════════════════════════ */

window.DECK_DATA = {

  /* ─── 표지 ──────────────────────────────── */
  coverLabel: "SANGGYEONRYE · 상견례",

  wedding: {
    groomName: "김민수",
    brideName: "이지영",
    dateLabel: "2026. 10. 11",
    dateSubtle: "TWO THOUSAND TWENTY-SIX"
  },

  // 표지 사진 (선택) — 비워두면 사진 영역 숨김
  coverPhoto: "",


  /* ─── 목차 ──────────────────────────────── */
  agenda: [
    { title: "신랑 가족 소개",      sub: "Groom's Family"  },
    { title: "신부 가족 소개",      sub: "Bride's Family"  },
    { title: "함께 준비해 온 시간",  sub: "What We've Done" },
    { title: "앞으로 함께할 시간",   sub: "What's Next"     },
    { title: "우리 두 사람",        sub: "Us"              },
    { title: "감사 인사",           sub: "Thank You"       }
  ],


  /* ─── 신랑 가족 ────────────────────────── */
  groomFamily: {
    side:   "신랑",
    sideEn: "GROOM'S FAMILY",
    members: [
      { role: "아버지", name: "김 ○ ○", year: "1900" },
      { role: "어머니", name: "박 ○ ○", year: "1900" },
      { role: "신랑",   name: "김민수",  year: "0000", self: true },
      { role: "여동생", name: "김 ○ ○", year: "0000" }
    ]
  },


  /* ─── 신부 가족 ────────────────────────── */
  brideFamily: {
    side:   "신부",
    sideEn: "BRIDE'S FAMILY",
    members: [
      { role: "아버지", name: "이 ○ ○", year: "1900" },
      { role: "어머니", name: "최 ○ ○", year: "1900" },
      { role: "오빠",   name: "이 ○ ○", year: "0000" },
      { role: "신부",   name: "이지영",  year: "0000", self: true }
    ]
  },


  /* ─── 지금까지 진행한 것들 ─────────────── */
  doneItems: [
    { date: "2026. 02", title: "식장 계약"      },
    { date: "2026. 02", title: "신혼여행 계약"   },
    { date: "2026. 02", title: "결혼 반지 계약"  },
    { date: "2026. 04", title: "결혼 반지 수령"  },
    { date: "2026. 05", title: "스튜디오 촬영"   }
  ],


  /* ─── 앞으로 진행할 것들 ────────────────
     ▸ finale: true 를 추가하면 결혼식처럼 강조 표시 */
  todoItems: [
    { date: "2026. 06",    title: "상견례"        },
    { date: "2026. 08-09", title: "혼주 의상 대여" },
    { date: "2026. 10",    title: "결혼식", finale: true }
  ],


  /* ─── 사진 페이지 (선택) ────────────────
     ▸ 최대 2장. 비어 있으면 슬라이드 자체가 표시되지 않음
     ▸ 예: "images/우리사진.jpg"  또는  "https://..." */
  photos: [
    "",
    ""
  ],


  /* ─── 마무리 인사 ──────────────────────── */
  closing: {
    message: "오늘 귀한 자리에 함께해 주셔서 감사합니다.\n두 사람이 시작하는 새로운 길을\n따뜻하게 지켜봐 주시기를 부탁드립니다.",
    sign:    "김민수 · 이지영 드림",
    thanks:  "감사합니다"
  }

};
