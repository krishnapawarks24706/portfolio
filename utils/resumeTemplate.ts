import { PROFILE } from '../data/profile';

// Downloads the resume PDF that is served from /public (see PROFILE.resumeUrl).
export const downloadResume = () => {
  const link = document.createElement('a');
  link.href = PROFILE.resumeUrl;
  link.download = PROFILE.resumeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Show success notification
  const notification = document.createElement('div');
  notification.innerHTML = '✅ Resume download started!';
  notification.style.cssText =
    'position: fixed; top: 20px; right: 20px; background: #10B981; color: white; padding: 15px 20px; border-radius: 8px; z-index: 10000; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,0.15);';
  document.body.appendChild(notification);
  setTimeout(() => {
    if (notification.parentNode) document.body.removeChild(notification);
  }, 4000);
};
