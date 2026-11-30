import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6B1829",
          borderRadius: 36,
        }}
      >
        <svg
          width="156"
          height="156"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="60"
            cy="60"
            r="54"
            stroke="#E8CF92"
            strokeWidth="1.4"
            strokeOpacity="0.6"
            strokeDasharray="3 3"
          />
          <circle
            cx="60"
            cy="60"
            r="48"
            fill="#E8CF92"
            fillOpacity="0.08"
            stroke="#E8CF92"
            strokeWidth="1.4"
            strokeOpacity="0.7"
          />
          <path
            d="M44 37L48 25L60 18L72 25L76 37H44Z"
            fill="#F6E2AE"
            fillOpacity="0.28"
            stroke="#E8CF92"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M49 32H71M52 26H68"
            stroke="#F6E2AE"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="60" cy="14" r="2.8" fill="#F6E2AE" />
          <path
            d="M41 44C30 41 24 50 26 60C28 69 36 72 42 68"
            fill="#F6E2AE"
            fillOpacity="0.16"
            stroke="#E8CF92"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M79 44C90 41 96 50 94 60C92 69 84 72 78 68"
            fill="#F6E2AE"
            fillOpacity="0.16"
            stroke="#E8CF92"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M41 47C41 38 49 34 60 34C71 34 79 38 79 47"
            stroke="#E8CF92"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M60 39V46"
            stroke="#F87171"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M55 41C57 44 63 44 65 41"
            stroke="#F6E2AE"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M47 49C49.5 47 52.5 47 54.5 49"
            stroke="#E8CF92"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M65.5 49C67.5 47 70.5 47 73 49"
            stroke="#E8CF92"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M56 53C55 64 56 75 64 81C70 85.5 78 83 79 77C80 72 75 70 72 73"
            stroke="#E8CF92"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M49 58C46 62 47 66 50 67"
            stroke="#F6E2AE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M71 58C73 61 73 63.5 71 65"
            stroke="#F6E2AE"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M36 93C44 88 52 88 60 93C68 88 76 88 84 93C76 98 68 99 60 97C52 99 44 98 36 93Z"
            fill="#F6E2AE"
            fillOpacity="0.28"
            stroke="#E8CF92"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="102" r="2" fill="#F6E2AE" />
          <circle cx="48" cy="100" r="1.4" fill="#F6E2AE" />
          <circle cx="72" cy="100" r="1.4" fill="#F6E2AE" />
        </svg>
      </div>
    ),
    {
      ...size,
    },
  );
}
