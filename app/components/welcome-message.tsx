"use client";

import { useEffect, useState } from "react";
import styles from "./welcome-message.module.scss";
import BotIcon from "../icons/bot.svg";
import Locale from "../locales";

const WELCOME_SHOWN_KEY = "welcome-message-shown";

interface WelcomeMessageProps {
  onClose: () => void;
}

export function WelcomeMessage({ onClose }: WelcomeMessageProps) {
  const handleClose = () => {
    localStorage.setItem(WELCOME_SHOWN_KEY, "true");
    onClose();
  };

  return (
    <div className={styles["welcome-overlay"]}>
      <div className={styles["welcome-modal"]}>
        <div className={styles["welcome-icon"]}>
          <BotIcon />
        </div>
        <h1 className={styles["welcome-title"]}>NextChat에 오신 것을 환영합니다!</h1>
        <p className={styles["welcome-description"]}>
          개인용 ChatGPT 챗봇으로 다양한 AI 모델과 대화할 수 있습니다.
        </p>
        <ul className={styles["welcome-features"]}>
          <li>🤖 다양한 AI 모델 지원</li>
          <li>💬 실시간 대화 경험</li>
          <li>🎨 커스터마이징 가능한 설정</li>
          <li>🔒 프라이버시 보호</li>
        </ul>
        <button className={styles["welcome-button"]} onClick={handleClose}>
          시작하기
        </button>
      </div>
    </div>
  );
}

export function useWelcomeMessage() {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const hasShown = localStorage.getItem(WELCOME_SHOWN_KEY);
    if (!hasShown) {
      setShowWelcome(true);
    }
  }, []);

  const hideWelcome = () => {
    setShowWelcome(false);
  };

  return { showWelcome, hideWelcome };
}
