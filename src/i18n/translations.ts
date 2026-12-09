import type { AiModelId, EducationStageId, ProjectId, SkillId, SkillMarqueeRowId } from '../data/profile';
import en from './locales/en.json';
import th from './locales/th.json';

export type Locale = 'th' | 'en';

export interface ProjectImageTranslation {
  buttonLabel?: string;
  alt: string;
  caption: string;
}

export interface ProjectTranslation {
  desc: string;
  images: Record<string, ProjectImageTranslation>;
}

export interface SiteTranslations {
  locale: {
    code: Locale;
    label: string;
  };
  meta: {
    title: string;
    description: string;
  };
  a11y: {
    languageSwitcher: string;
    avatarAlt: string;
    projectFilterGroup: string;
    githubLinkLabel: string;
    switcherLabel: string;
    lightboxDialog: string;
    lightboxClose: string;
  };
  header: {
    name: string;
    title: string;
    ageTemplate: string;
    sub: string;
  };
  section: {
    about: string;
    skills: string;
    projects: string;
    ai: string;
    education: string;
  };
  about: {
    p1: {
      prefix: string;
      strong: string;
      suffix: string;
    };
    p2: {
      prefix: string;
      linkText: string;
      suffix: string;
    };
    p3: string;
    p4: string;
    closing: string;
  };
  stack: {
    manual: string;
    ai: string;
    colLang: string;
    colFw: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  skill: Record<SkillId, string>;
  skillStack: Record<SkillMarqueeRowId, string>;
  filter: {
    all: string;
  };
  projects: Record<ProjectId, ProjectTranslation>;
  ai: Record<'subtitle' | 'duration' | AiModelId, string>;
  edu: Record<
    EducationStageId,
    {
      stage: string;
      school: string;
      detail?: string;
    }
  >;
  footer: {
    copyright: string;
    trademark: string;
    creditsLabel: string;
    streamlineBy: string;
    rustBy: string;
    godotBy: string;
    solidityBy: string;
    dockerVia: string;
    adjusted: string;
  };
}

export const translations: Record<Locale, SiteTranslations> = {
  th: th as SiteTranslations,
  en: en as SiteTranslations,
};

export const SUPPORTED_LOCALES: Locale[] = ['th', 'en'];
