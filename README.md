# Lucky Lunch Picker

간단한 점심 메뉴 추천 미니앱입니다. 
예산(최대 금액) + 무드 태그(복수 선택)로 필터링한 뒤, 룰렛을 돌려 오늘 점심을 뽑아줍니다.

## 기능
- 한국 점심 메뉴 데이터셋 (가격/무드 태그 포함)
- 무드 칩 복수 선택
- 예산 슬라이더 필터
- 필터 결과 기반 룰렛(원형 wheel)
- 결정론적(Deterministic) 선택 로직 + 회전 애니메이션
- 결과 카드(메뉴명/설명/예상가격)
- 모바일/데스크탑 반응형 UI

## 실행 방법
빌드 도구 필요 없음. 정적 파일이라 바로 실행하면 됩니다.

```bash
# 폴더 이동
cd mini-apps/2026-02-11-lucky-lunch-picker

# 방법 1) 파일 직접 열기
open index.html

# 방법 2) 로컬 서버
python3 -m http.server 8080
# 브라우저: http://localhost:8080
```

## 파일 구조
- `index.html` : UI 골격
- `styles.css` : 테마/레이아웃/애니메이션
- `app.js` : 데이터, 필터, 룰렛 로직, 결과 렌더
- `PLAN.md` : 계획 문서
