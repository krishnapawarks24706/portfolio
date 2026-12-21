import React from "react";
import { 
  HiLocationMarker, 
  HiMail, 
  HiTranslate, 
  HiClock, 
  HiBriefcase, 
  HiCollection, 
  HiLightningBolt, 
  HiChevronDown, 
  HiDownload 
} from "react-icons/hi";

export const LocationIcon = () => (
  <HiLocationMarker className="h-6 w-6" />
);

export const EmailIcon = () => (
  <HiMail className="h-6 w-6" />
);

export const LanguageIcon = () => (
  <HiTranslate className="h-6 w-6" />
);

export const TimezoneIcon = () => (
  <HiClock className="h-6 w-6" />
);

export const ExperienceIcon = () => (
  <HiBriefcase className="w-8 h-8" />
);

export const ProjectsIcon = () => (
  <HiCollection className="w-8 h-8" />
);

export const SkillsIcon = () => (
  <HiLightningBolt className="w-8 h-8" />
);

export const ChevronDownIcon = () => (
  <HiChevronDown className="w-4 h-4 transition-transform duration-300" />
);

export const DownloadIcon = () => (
  <HiDownload className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
);

export const ContactIcon = () => (
  <HiMail className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" />
);