import { Howl } from 'howler';

const sounds = {
    welcome: new Howl({ src: ['/sounds/user_welcome.mp3'], volume: 0.7 }),
    create: new Howl({ src: ['/sounds/user_create.mp3'], volume: 0.7 }),
    update: new Howl({ src: ['/sounds/user_update.mp3'], volume: 0.7 }),
    delete: new Howl({ src: ['/sounds/user_delete.mp3'], volume: 0.7 }),
    courseWelcome: new Howl({ src: ['/sounds/course_welcome.mp3'], volume: 0.7 }),
    courseCreate: new Howl({ src: ['/sounds/course_create.mp3'], volume: 0.7 }),
    courseUpdate: new Howl({ src: ['/sounds/course_update.mp3'], volume: 0.7 }),
    courseDelete: new Howl({ src: ['/sounds/course_delete.mp3'], volume: 0.7 }),
    warning: new Howl({ src: ['/sounds/action_warning.mp3'], volume: 0.7 }),
    operationSuccess: new Howl({ src: ['/sounds/operation_success.mp3'], volume: 0.7 }),
};

export const playSound = (soundName) => {
    if (sounds[soundName]) {
        sounds[soundName].play();
    } else {
        console.warn(`Sound "${soundName}" not found`);
    }
};

export const stopAllSounds = () => {
    Object.values(sounds).forEach(sound => sound.stop());
};
