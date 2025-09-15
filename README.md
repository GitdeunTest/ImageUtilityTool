# 🖼 이미지 변환 도구 (React + TypeScript)

> 다양한 이미지 편집 기능을 제공하는 웹 도구입니다.  

---

## 📌 주요 기능

| 기능 | 설명 |
|------|------|
| 📂 이미지 업로드 | 사용자 로컬 이미지 업로드 |
| 🔄 흑백 변환 | 그레이스케일 필터 적용 |
| 🔁 회전 | 90도씩 회전 |
| ↔️ 반전 | 좌우 / 상하 반전 |
| 🎯 리사이즈 | 너비와 높이를 입력해 리사이즈 |
| 🌞 밝기 조절 | 슬라이더로 밝기 조정 |
| 🎨 필터 효과 | 세피아 / 색반전 / 블러 효과 적용 |
| ✂️ 자르기 | 원하는 영역 드래그로 자르기 (`react-easy-crop`) |
| 📤 포맷 변환 | PNG ↔ JPG ↔ WebP |
| 📉 압축 저장 | 슬라이더로 이미지 용량 조절 |
| 💾 이미지 다운로드 | 처리된 이미지 저장 가능 |

---

## 🛠 설치 방법

```bash
git clone https://github.com/GitdeunTest/ImageUtilityTool.git
npm install
npm run dev
```

## 🧱 프로젝트 구조
```
src/
├── components/
│   ├── ImageUploader.tsx
│   ├── ImagePreview.tsx
│   ├── ImageActions.tsx
│   └── CropModal.tsx
├── utils/
│   └── image/
│       ├── brightness.ts
│       ├── compress.ts
│       ├── download.ts
│       ├── filter.ts
│       ├── flip.ts
│       ├── format.ts
│       ├── grayscale.ts
│       ├── index.ts
│       ├── loader.ts
│       ├── resize.ts
│       └── rotate.ts
└── App.tsx
```

## 🖼 미리보기
<img width="545" height="855" alt="image" src="https://github.com/user-attachments/assets/f5f2b3d9-b2b9-42f7-882b-01bdc22076b6" />
