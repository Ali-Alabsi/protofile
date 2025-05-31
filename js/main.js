import { animationFunctions, userInteractionFunctions, projectsFunctions } from './functions.js';

document.addEventListener('DOMContentLoaded', () => {
    // تهيئة التحريكات
    animationFunctions.initializeAOS();

    // تهيئة الكتابة المتحركة
    const typingElement = document.querySelector('.typing-text');
    const texts = [
        'مطور برمجيات',
        'مطور تطبيقات',
        'مصمم مواقع',
        'خبير تقني'
    ];
    animationFunctions.initializeTypeWriter(typingElement, texts);

    // تهيئة التفاعلات
    userInteractionFunctions.initializeThemeToggle();
    userInteractionFunctions.initializeSmoothScroll();

    // تهيئة المشاريع
    projectsFunctions.initializeProjectFilters();
});