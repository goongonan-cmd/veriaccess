/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Declare the QrScanner library loaded from the CDN
declare const QrScanner: any;

document.addEventListener('DOMContentLoaded', () => {
    // Mock data for initial state
    const mockDoors = [
        { id: 1, name: 'الباب الرئيسي', location: 'اللوبي', status: 'مغلق وآمن' },
        { id: 2, name: 'باب غرفة الاجتماعات', location: 'الطابق الثاني', status: 'مفتوح' },
        { id: 3, name: 'باب المختبر', location: 'الطابق السفلي', status: 'مغلق وآمن' },
    ];

    // Application state
    let doors = [...mockDoors];
    let qrScanner: any = null;

    // Select DOM Elements
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const doorsList = document.getElementById('doors-list');
    const totalDoorsStat = document.getElementById('total-doors-stat');

    const addDoorBtnMain = document.getElementById('add-door-btn-main');
    const addDoorModal = document.getElementById('add-door-modal');
    const addDoorModalClose = document.getElementById('add-door-modal-close');
    const addDoorForm = document.getElementById('add-door-form') as HTMLFormElement;
    const doorNameInput = document.getElementById('door-name') as HTMLInputElement;
    const doorLocationInput = document.getElementById('door-location') as HTMLInputElement;
    
    const qrModal = document.getElementById('qr-modal');
    const qrModalClose = document.getElementById('qr-modal-close');
    const qrModalTitle = document.getElementById('qr-modal-title');
    const qrCodeContainer = document.getElementById('qr-code-container');

    const notification = document.getElementById('notification');
    
    // Scanner elements
    const videoEl = document.getElementById('camera-preview') as HTMLVideoElement;
    const scanBtn = document.getElementById('scan-btn');
    const scanResult = document.getElementById('scan-result');

    /**
     * Shows a notification message.
     * @param message The message to display.
     * @param type The type of notification ('success' or 'error').
     */
    const showNotification = (message: string, type: 'success' | 'error') => {
        if (!notification) return;
        notification.textContent = message;
        notification.className = `notification ${type} show`;
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    };

    /**
     * Renders the list of doors into the DOM.
     */
    const renderDoors = () => {
        if (!doorsList || !totalDoorsStat) return;
        doorsList.innerHTML = ''; // Clear existing list
        doors.forEach(door => {
            const doorCard = document.createElement('div');
            doorCard.className = 'door-card';
            doorCard.innerHTML = `
                <div class="door-header">
                    <div class="door-info">
                        <h3>${door.name}</h3>
                        <div class="door-status">${door.location} - <span style="color: ${door.status === 'مفتوح' ? 'var(--danger)' : 'var(--success)'}; font-weight: bold;">${door.status}</span></div>
                    </div>
                    <div class="door-icon">🚪</div>
                </div>
                <div class="door-actions">
                    <button class="action-icon settings" aria-label="إعدادات ${door.name}">⚙️</button>
                    <button class="action-icon qr" data-door-id="${door.id}" data-door-name="${door.name}" aria-label="رمز QR لـ ${door.name}">📱</button>
                </div>
            `;
            doorsList.appendChild(doorCard);
        });
        totalDoorsStat.textContent = doors.length.toString();
    };

    /**
     * Stops the QR scanner and resets the UI.
     */
    const stopScanner = () => {
        if (qrScanner) {
            qrScanner.stop();
            qrScanner.destroy();
            qrScanner = null;
            if (videoEl) videoEl.style.display = 'none';
            if (scanBtn) scanBtn.textContent = 'بدء المسح';
            if (scanResult) scanResult.textContent = 'لم يتم مسح أي رمز بعد.';
        }
    };

    /**
     * Starts the QR scanner.
     */
    const startScanner = async () => {
        if (qrScanner) {
            stopScanner();
            return;
        }

        if (!videoEl || !scanBtn || !scanResult) return;
        
        scanResult.textContent = 'جاري تشغيل الكاميرا...';
        if(videoEl) videoEl.style.display = 'block';

        try {
            await QrScanner.hasCamera();
            qrScanner = new QrScanner(
                videoEl,
                (result: { data: string }) => {
                    if(scanResult) scanResult.textContent = `تم العثور على الرمز: ${result.data}`;
                    showNotification('تم مسح الرمز بنجاح!', 'success');
                    stopScanner();
                },
                {
                    highlightScanRegion: true,
                    highlightCodeOutline: true,
                },
            );

            await qrScanner.start();
            if (scanBtn) scanBtn.textContent = 'إيقاف المسح';
            if (scanResult) scanResult.textContent = 'جاري البحث عن رمز...';

        } catch (error) {
            console.error("QR Scanner Error:", error);
            if(scanResult) scanResult.textContent = 'خطأ: لا يمكن الوصول إلى الكاميرا.';
            showNotification('لا يمكن الوصول إلى الكاميرا.', 'error');
            stopScanner();
        }
    };

    /**
     * Switches the active content tab.
     * @param targetId The ID of the content section to show.
     */
    const switchTab = (targetId: string) => {
        contentSections.forEach(section => {
            const isActive = section.id === targetId;
            section.classList.toggle('active', isActive);
            // If switching away from scanner, stop it to release the camera
            if (section.id === 'scanner' && !isActive) {
                stopScanner();
            }
        });
        bottomNavItems.forEach(item => {
            const isActive = item.getAttribute('data-target') === targetId;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-selected', isActive.toString());
        });
    };
    
    // --- Event Listeners ---

    // Navigation
    bottomNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            if (target) {
                switchTab(target);
            }
        });
    });

    // Add Door Modal
    addDoorBtnMain?.addEventListener('click', () => addDoorModal?.classList.add('active'));
    addDoorModalClose?.addEventListener('click', () => addDoorModal?.classList.remove('active'));

    // QR Code Modal
    qrModalClose?.addEventListener('click', () => qrModal?.classList.remove('active'));

    // Form submission
    addDoorForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!doorNameInput.value || !doorLocationInput.value) return;

        const newDoor = {
            id: Date.now(), // Use timestamp for a unique ID
            name: doorNameInput.value,
            location: doorLocationInput.value,
            status: 'مغلق وآمن',
        };
        doors.push(newDoor);
        renderDoors();
        addDoorForm.reset();
        addDoorModal?.classList.remove('active');
        showNotification('تمت إضافة الباب بنجاح!', 'success');
    });

    // Door actions (like showing QR code)
    doorsList?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const qrButton = target.closest('.qr');
        if (qrButton) {
            const doorId = qrButton.getAttribute('data-door-id');
            const doorName = qrButton.getAttribute('data-door-name');
            
            if (qrModalTitle) qrModalTitle.textContent = `رمز QR لـ ${doorName}`;
            
            if (qrCodeContainer) {
                qrCodeContainer.innerHTML = ''; // Clear previous content
                const qrData = `VeriAccessDoor:${doorId}`; // Data to encode in the QR
                const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=200x200&bgcolor=ffffff`;

                const qrImage = document.createElement('img');
                qrImage.src = qrApiUrl;
                qrImage.alt = `رمز QR لـ ${doorName}`;
                qrImage.style.width = '100%';
                qrImage.style.height = '100%';
                
                qrCodeContainer.appendChild(qrImage);
            }

            qrModal?.classList.add('active');
        }
    });
    
    // Scan button listener
    scanBtn?.addEventListener('click', startScanner);

    // Close modals with Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            addDoorModal?.classList.remove('active');
            qrModal?.classList.remove('active');
            stopScanner();
        }
    });

    // Initial application state
    renderDoors();
});