---
# =============================================================================
# Research 항목 템플릿
# -----------------------------------------------------------------------------
# 사용법: 이 파일을 _research/<영문-파일명>.md 로 복사한 뒤 값을 채웁니다.
#         상세 페이지 주소는 /research/<영문-파일명>/ 이 됩니다.
# (_templates 폴더는 밑줄로 시작해서 사이트에 올라가지 않습니다.)
# =============================================================================
title: "Research topic title"
order: 50               # 메인 페이지에서의 순서. 작을수록 위. 10 단위로 띄워 두면 끼워 넣기 쉽습니다.
current: false          # true 면 제목 옆에 "Current" 배지가 붙습니다.
summary: "메인 페이지에 보일 2~3문장 요약 (영어)."
image: "research/intro_your_topic.png"   # images/ 아래 경로. 이름은 intro_*.png, 크기는 5:3 (예: 1500×900) 정지 이미지 권장.
image_alt: "그림 설명 (화면 낭독기용)"
links:                  # 버튼 목록. 필요 없으면 links: [] 로 두세요.
  - label: "Journal 2026"                       # 저널 약칭 + 연도
    url: "https://doi.org/10.xxxx/xxxxx"        # 외부 주소는 새 탭에서 열립니다
  - label: "Slides"
    url: "/files/your-slides.pdf"               # 사이트 내부 파일
header:
  og_image: "research/your-image.png"           # 링크 공유 시 미리보기 이미지 (선택)
---

<!--
  아래 본문이 상세 페이지(/research/<파일명>/)가 됩니다.
  본문을 비워 두면 메인 페이지의 [Details] 버튼이 자동으로 숨겨집니다.
  이 안내 주석은 지우고 쓰세요.
-->

## Introduction

## Method

## Results

## Publications
