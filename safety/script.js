document.addEventListener('DOMContentLoaded', () => {
    const socialBtns = document.querySelectorAll('.social-btn');
    const deviceBtns = document.querySelectorAll('.device-btn');
    
    const contentBlocks = document.querySelectorAll('.tg-iphone, .tg-android, .tg-comp, .vk-iphone, .vk-android, .vk-comp, .max-iphone, .max-android, .max-comp');

    let selectedSocial = null;
    let selectedDevice = null;

    function updateView() {
        contentBlocks.forEach(block => {
            block.classList.remove('block-active');
        });

        if (selectedSocial && selectedDevice) {
            const targetClass = `${selectedSocial}-${selectedDevice}`;
            const targetBlock = document.querySelector(`.${targetClass}`);
            
            if (targetBlock) {
                targetBlock.classList.add('block-active');
            }
        }
    }

    socialBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            socialBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            selectedSocial = btn.dataset.social;
            updateView();
        });
    });

    deviceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            deviceBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            selectedDevice = btn.dataset.device;
            updateView();
        });
    });
});
