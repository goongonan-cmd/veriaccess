/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Declare the QrScanner library loaded from the CDN
declare const QrScanner: any;

// Define the structure for a door object
interface Door {
    id: number;
    name: string;
    location: string;
    status: 'مفتوح' | 'مغلق وآمن';
    accessLevel: 'عام' | 'مقيد' | 'للموظفين فقط' | 'إداري';
    latitude?: number;
    longitude?: number;
    type: 'فردي' | 'مجمع'; // New property for door type
    managerIds?: number[];    // New property for community doors
}

// Define the structure for a user object
interface User {
    id: number;
    name: string;
    email: string;
    avatar: string; // First letter of the name
}

document.addEventListener('DOMContentLoaded', () => {
    // --- MOCK DATA ---
    const mockUsers: User[] = [
        { id: 101, name: 'مدير النظام', email: 'admin@veriaccess.com', avatar: 'م' },
        { id: 102, name: 'علي حسن', email: 'ali.h@example.com', avatar: 'ع' },
        { id: 103, name: 'فاطمة الزهراء', email: 'fatima.z@example.com', avatar: 'ف' },
        { id: 104, name: 'سارة خالد', email: 'sara.k@example.com', avatar: 'س' },
        { id: 105, name: 'محمد عبدالله', email: 'mo.a@example.com', avatar: 'م' },
    ];
        
    const mockDoors: Door[] = [
        { id: 1, name: 'الباب الرئيسي', location: 'اللوبي', status: 'مغلق وآمن', accessLevel: 'عام', latitude: 34.0522, longitude: -118.2437, type: 'فردي' },
        { id: 2, name: 'باب غرفة الاجتماعات', location: 'الطابق الثاني', status: 'مفتوح', accessLevel: 'مقيد', type: 'فردي' },
        { id: 3, name: 'باب المختبر', location: 'الطابق السفلي', status: 'مغلق وآمن', accessLevel: 'للموظفين فقط', type: 'فردي' },
        { id: 4, name: 'بوابة العمارة', location: 'المدخل الرئيسي للمبنى B', status: 'مغلق وآمن', accessLevel: 'عام', type: 'مجمع', managerIds: [102, 103, 104, 105] },
    ];
    
    // --- APPLICATION STATE ---
    let doors: Door[] = [...mockDoors];
    let currentUser: User = mockUsers[0]; // The current user is the admin
    let qrScanner: any = null;
    let callState: 'idle' | 'incoming' | 'active' = 'idle';
    let callPartner: User | null = null;
    let callContextDoor: Door | null = null; // The door related to the call
    let callTimerInterval: number | null = null;


    // --- DOM ELEMENT SELECTION ---
    // Navigation & Core
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const notification = document.getElementById('notification');
    
    // Dashboard
    const totalDoorsStat = document.getElementById('total-doors-stat');
    const goToDoorsBtn = document.getElementById('go-to-doors');
    const goToWorkBtn = document.getElementById('go-to-work');
    const goToGateBtn = document.getElementById('go-to-gate');
    const goToRentBtn = document.getElementById('go-to-rent');
    
    // Doors
    const doorsList = document.getElementById('doors-list');
    const addDoorBtnMain = document.getElementById('add-door-btn-main');

    // Modals
    const addDoorModal = document.getElementById('add-door-modal');
    const editDoorModal = document.getElementById('edit-door-modal');
    const qrModal = document.getElementById('qr-modal');

    // Add Door Modal
    const addDoorModalClose = document.getElementById('add-door-modal-close');
    const addDoorForm = document.getElementById('add-door-form') as HTMLFormElement;
    const doorNameInput = document.getElementById('door-name') as HTMLInputElement;
    const doorLocationInput = document.getElementById('door-location') as HTMLInputElement;
    const addDoorTypeSelect = document.getElementById('add-door-type') as HTMLSelectElement;
    const addDoorManagersContainer = document.getElementById('add-door-managers-container');
    const addDoorManagersList = document.getElementById('add-door-managers-list');
    const addDoorAccessLevelSelect = document.getElementById('add-door-access-level') as HTMLSelectElement;
    const addDoorLatInput = document.getElementById('add-door-lat') as HTMLInputElement;
    const addDoorLngInput = document.getElementById('add-door-lng') as HTMLInputElement;
    const addDoorGetLocationBtn = document.getElementById('add-door-get-location-btn');
    
    // Edit Door Modal
    const editDoorModalClose = document.getElementById('edit-door-modal-close');
    const editDoorForm = document.getElementById('edit-door-form') as HTMLFormElement;
    const editDoorIdInput = document.getElementById('edit-door-id') as HTMLInputElement;
    const editDoorNameInput = document.getElementById('edit-door-name') as HTMLInputElement;
    const editDoorLocationInput = document.getElementById('edit-door-location') as HTMLInputElement;
    const editDoorTypeSelect = document.getElementById('edit-door-type') as HTMLSelectElement;
    const editDoorManagersContainer = document.getElementById('edit-door-managers-container');
    const editDoorManagersList = document.getElementById('edit-door-managers-list');
    const editDoorStatusSelect = document.getElementById('edit-door-status') as HTMLSelectElement;
    const editDoorAccessLevelSelect = document.getElementById('edit-door-access-level') as HTMLSelectElement;
    const editDoorLatInput = document.getElementById('edit-door-lat') as HTMLInputElement;
    const editDoorLngInput = document.getElementById('edit-door-lng') as HTMLInputElement;
    const editDoorGetLocationBtn = document.getElementById('edit-door-get-location-btn');
    const deleteDoorBtn = document.getElementById('delete-door-btn');

    // QR Modal
    const qrModalClose = document.getElementById('qr-modal-close');
    const qrModalTitle = document.getElementById('qr-modal-title');
    const qrCodeContainer = document.getElementById('qr-code-container');
    
    // Scanner
    const videoEl = document.getElementById('camera-preview') as HTMLVideoElement;
    const scanBtn = document.getElementById('scan-btn');
    const scanResult = document.getElementById('scan-result');
    
    // Profile
    const profileAvatar = document.getElementById('profile-avatar');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const showMyQrBtn = document.getElementById('show-my-qr-btn');
    const accountSettingsBtn = document.getElementById('account-settings-btn');
    const notificationsSettingsBtn = document.getElementById('notifications-settings-btn');
    const securitySettingsBtn = document.getElementById('security-settings-btn');
    const logoutBtn = document.getElementById('logout-btn');

    // Call Screen
    const callScreen = document.getElementById('call-screen');

    // --- FUNCTIONS ---

    /**
     * Shows a notification message.
     * @param message The message to display.
     * @param type The type of notification ('success', 'error', or 'info').
     */
    const showNotification = (message: string, type: 'success' | 'error' | 'info' | 'warning') => {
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

            const managersHtml = door.type === 'مجمع' && door.managerIds
                ? `
                <div class="manager-avatars">
                    ${mockUsers
                        .filter(u => door.managerIds!.includes(u.id))
                        .slice(0, 5) // Show max 5 avatars
                        .map(u => `<div class="manager-avatar" title="${u.name}">${u.avatar}</div>`)
                        .join('')}
                    ${door.managerIds.length > 5 ? `<div class="manager-avatar" title="${door.managerIds.length - 5} more">+${door.managerIds.length - 5}</div>` : ''}
                </div>
                `
                : '';

            doorCard.innerHTML = `
                ${door.type === 'مجمع' ? '<div class="door-badge">مجمع</div>' : ''}
                <div class="door-header">
                    <div class="door-info">
                        <h3>${door.name}</h3>
                        <div class="door-status">${door.location} - <b>${door.accessLevel}</b></div>
                        ${door.latitude && door.longitude ? `<div class="door-coords">📍 ${door.latitude.toFixed(4)}, ${door.longitude.toFixed(4)}</div>` : ''}
                        <div class="door-status"><span style="color: ${door.status === 'مفتوح' ? 'var(--danger)' : 'var(--success)'}; font-weight: bold;">${door.status}</span></div>
                    </div>
                    <div class="door-icon">🚪</div>
                </div>
                ${managersHtml}
                <div class="door-actions">
                    <label class="toggle-switch" title="تبديل حالة ${door.name}">
                        <input type="checkbox" class="toggle-switch-checkbox" data-door-id="${door.id}" ${door.status === 'مفتوح' ? 'checked' : ''} aria-label="تبديل حالة ${door.name}">
                        <span class="toggle-switch-slider"></span>
                    </label>
                    <button class="action-icon settings" data-door-id="${door.id}" aria-label="إعدادات ${door.name}">⚙️</button>
                    <button class="action-icon qr" data-door-id="${door.id}" data-door-name="${door.name}" aria-label="رمز QR لـ ${door.name}">📱</button>
                </div>
            `;
            doorsList.appendChild(doorCard);
        });
        totalDoorsStat.textContent = doors.length.toString();
    };
    
    /**
     * Renders the current user's profile data.
     */
    const renderProfile = () => {
        if (!profileAvatar || !profileName || !profileEmail) return;
        profileAvatar.textContent = currentUser.avatar;
        profileName.textContent = currentUser.name;
        profileEmail.textContent = currentUser.email;
    };

    /**
     * Generates and displays a QR code in the modal.
     * @param data The data to encode in the QR code.
     * @param title The title for the QR modal.
     */
    const showQrCode = (data: string, title: string) => {
        if (qrModalTitle) qrModalTitle.textContent = title;
        if (qrCodeContainer) {
            qrCodeContainer.innerHTML = ''; // Clear previous content
            const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=200x200&bgcolor=ffffff`;

            const qrImage = document.createElement('img');
            qrImage.src = qrApiUrl;
            qrImage.alt = title;
            qrImage.style.width = '100%';
            qrImage.style.height = '100%';
            qrCodeContainer.appendChild(qrImage);
        }
        qrModal?.classList.add('active');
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
        videoEl.style.display = 'block';

        try {
            await QrScanner.hasCamera();
            qrScanner = new QrScanner(
                videoEl,
                (result: { data: string }) => {
                    if (scanResult) scanResult.textContent = `تم العثور على الرمز: ${result.data}`;
                    stopScanner();
                    handleScanResult(result.data);
                },
                { highlightScanRegion: true, highlightCodeOutline: true },
            );
            await qrScanner.start();
            if (scanBtn) scanBtn.textContent = 'إيقاف المسح';
            if (scanResult) scanResult.textContent = 'جاري البحث عن رمز...';
        } catch (error) {
            console.error("QR Scanner Error:", error);
            if (scanResult) scanResult.textContent = 'خطأ: لا يمكن الوصول إلى الكاميرا.';
            showNotification('لا يمكن الوصول إلى الكاميرا.', 'error');
            stopScanner();
        }
    };

    /**
     * Handles the data from a scanned QR code.
     * @param data The scanned data string.
     */
    const handleScanResult = (data: string) => {
        if (data.startsWith('VeriAccessUser:')) {
            const userId = parseInt(data.split(':')[1], 10);
            const user = mockUsers.find(u => u.id === userId);
            if (user) {
                showNotification(`هذا الرمز خاص بالمستخدم: ${user.name}`, 'info');
            } else {
                showNotification('رمز المستخدم غير صالح.', 'error');
            }
        } else if (data.startsWith('VeriAccessDoor:')) {
            const doorId = parseInt(data.split(':')[1], 10);
            const door = doors.find(d => d.id === doorId);
            if(door) {
                showNotification(`طلب وصول وارد من '${door.name}'...`, 'info');
                const visitor = mockUsers[1]; // Simulate 'Ali Hassan' as the visitor.
                simulateIncomingCall(visitor, door);
            } else {
                showNotification('رمز الباب غير صالح.', 'error');
            }
        } else {
            showNotification(`محتوى الرمز: ${data}`, 'info');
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
    
    /**
     * Populates the managers list in the add/edit modal.
     * @param container The HTML element to populate.
     * @param door The door being edited, if any.
     */
    const populateManagersList = (container: HTMLElement, door?: Door) => {
        container.innerHTML = '';
        // Exclude the system admin from being a regular manager
        const availableUsers = mockUsers.filter(u => u.id !== currentUser.id);
        availableUsers.forEach(user => {
            const isChecked = door?.managerIds?.includes(user.id) ? 'checked' : '';
            const itemHtml = `
                <div class="manager-select-item">
                    <label for="manager-${user.id}-${door?.id ?? 'new'}">
                        <input type="checkbox" id="manager-${user.id}-${door?.id ?? 'new'}" value="${user.id}" ${isChecked}>
                        <div class="avatar">${user.avatar}</div>
                        <span>${user.name}</span>
                    </label>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', itemHtml);
        });
    };
    
    /**
     * Toggles the visibility of the managers container based on door type selection.
     */
    const handleDoorTypeChange = (typeSelect: HTMLSelectElement, managersContainer: HTMLElement) => {
        if (typeSelect.value === 'مجمع') {
            managersContainer.style.display = 'block';
        } else {
            managersContainer.style.display = 'none';
        }
    };
    
    /**
     * Opens the edit modal and populates it with door data.
     * @param doorId The ID of the door to edit.
     */
    const openEditModal = (doorId: number) => {
        const door = doors.find(d => d.id === doorId);
        if (!door || !editDoorModal || !editDoorTypeSelect || !editDoorManagersContainer || !editDoorManagersList) return;

        editDoorIdInput.value = door.id.toString();
        editDoorNameInput.value = door.name;
        editDoorLocationInput.value = door.location;
        editDoorStatusSelect.value = door.status;
        editDoorAccessLevelSelect.value = door.accessLevel;
        editDoorLatInput.value = door.latitude?.toString() ?? '';
        editDoorLngInput.value = door.longitude?.toString() ?? '';
        
        editDoorTypeSelect.value = door.type;
        populateManagersList(editDoorManagersList, door);
        handleDoorTypeChange(editDoorTypeSelect, editDoorManagersContainer);

        editDoorModal.classList.add('active');
    };

    /**
     * Fetches the current geolocation and populates the given input fields.
     */
    const handleGetLocation = (latInput: HTMLInputElement, lngInput: HTMLInputElement) => {
        if (!navigator.geolocation) {
            showNotification('الموقع الجغرافي غير مدعوم من قبل هذا المتصفح.', 'error');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {
                latInput.value = position.coords.latitude.toString();
                lngInput.value = position.coords.longitude.toString();
                showNotification('تم جلب الموقع بنجاح!', 'success');
            },
            () => {
                showNotification('غير قادر على استرداد الموقع. يرجى التحقق من الأذونات.', 'error');
            }
        );
    };

    // --- CALLING SYSTEM FUNCTIONS ---

    const endCall = () => {
        callState = 'idle';
        if (callScreen) {
            callScreen.classList.remove('active');
            callScreen.innerHTML = '';
        }
        if (callTimerInterval) {
            clearInterval(callTimerInterval);
            callTimerInterval = null;
        }
        callPartner = null;
        callContextDoor = null; // Reset context door
    };

    const answerCall = () => {
        if (!callPartner || !callContextDoor) return; // Must have a caller and a door context
        callState = 'active';
        let callDuration = 0;
        
        const renderActiveCall = () => {
            if (!callScreen || !callPartner || !callContextDoor) return;
             const minutes = Math.floor(callDuration / 60).toString().padStart(2, '0');
             const seconds = (callDuration % 60).toString().padStart(2, '0');
            
            // Highlight the door from which the call originated.
            const doorsHtml = doors.map(door => `
                <div class="access-door-item ${door.id === callContextDoor?.id ? 'highlight' : ''}" data-door-id="${door.id}">
                    <span>${door.name}</span>
                    <button class="grant-access-btn" data-door-id="${door.id}">فتح</button>
                </div>
            `).join('');

            callScreen.innerHTML = `
                <div class="call-container">
                    <div class="caller-info">
                        <div class="avatar">${callPartner.avatar}</div>
                        <h2>${callPartner.name}</h2>
                        <p id="call-timer">${minutes}:${seconds}</p>
                    </div>
                    <div class="in-call-controls">
                        <div class="grant-access-section">
                            <h4>منح الوصول لـ ${callContextDoor.name}:</h4>
                            ${doorsHtml}
                        </div>
                        <div class="call-actions">
                            <button class="call-button secondary" aria-label="Mute">🎤<span>كتم</span></button>
                            <button class="call-button decline" id="end-call-btn" aria-label="End Call">📞<span>إنهاء</span></button>
                            <button class="call-button secondary" aria-label="Speaker">🔊<span>مكبر</span></button>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('end-call-btn')?.addEventListener('click', endCall);
             document.querySelectorAll('.grant-access-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const target = e.target as HTMLButtonElement;
                    const doorId = parseInt(target.dataset.doorId!, 10);
                    const door = doors.find(d => d.id === doorId);
                    if (door && callPartner) {
                        showNotification(`تم فتح '${door.name}' لـ ${callPartner.name}!`, 'success');
                    }
                });
            });
        };

        renderActiveCall();
        callTimerInterval = window.setInterval(() => {
            callDuration++;
            renderActiveCall();
        }, 1000);
    };
    
    const simulateIncomingCall = (caller: User, door: Door) => {
        callState = 'incoming';
        callPartner = caller;
        callContextDoor = door; // Set the context door
        if (!callScreen) return;

        let callContextText = `يطلب الوصول عبر: <strong>${door.name}</strong>`;
        if (door.type === 'مجمع' && door.managerIds) {
            callContextText = `مكالمة واردة لمجمع '<strong>${door.name}</strong>'.<br>يتم إشعار ${door.managerIds.length} مديرين.`;
        }

        callScreen.innerHTML = `
             <div class="call-container">
                <div class="caller-info">
                    <div class="avatar">${caller.avatar}</div>
                    <h2>${caller.name}</h2>
                    <p>مكالمة واردة...</p>
                    <p class="call-context">${callContextText}</p>
                </div>
                <div class="call-actions">
                    <button class="call-button decline" id="decline-call-btn" aria-label="Decline">📞<span>رفض</span></button>
                    <button class="call-button accept" id="accept-call-btn" aria-label="Accept">📞<span>قبول</span></button>
                </div>
            </div>
        `;
        callScreen.classList.add('active');
        document.getElementById('accept-call-btn')?.addEventListener('click', answerCall);
        document.getElementById('decline-call-btn')?.addEventListener('click', endCall);
    };

    // --- EVENT LISTENERS ---

    // Navigation
    bottomNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            if (target) switchTab(target);
        });
    });

    // Add Door Modal
    addDoorBtnMain?.addEventListener('click', () => {
        if (!addDoorModal || !addDoorManagersList || !addDoorTypeSelect || !addDoorManagersContainer) return;
        addDoorModal.classList.add('active');
        populateManagersList(addDoorManagersList);
        // Reset and hide manager list initially
        addDoorTypeSelect.value = 'فردي';
        handleDoorTypeChange(addDoorTypeSelect, addDoorManagersContainer);
    });
    addDoorModalClose?.addEventListener('click', () => addDoorModal?.classList.remove('active'));

    // Edit Door Modal
    editDoorModalClose?.addEventListener('click', () => editDoorModal?.classList.remove('active'));

    // QR Code Modal
    qrModalClose?.addEventListener('click', () => qrModal?.classList.remove('active'));

    // Form submission for adding a door
    addDoorForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const doorType = addDoorTypeSelect.value as Door['type'];
        let managerIds: number[] | undefined = undefined;

        if (doorType === 'مجمع') {
            if (!addDoorManagersList) return;
            managerIds = Array.from(addDoorManagersList.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => parseInt((cb as HTMLInputElement).value, 10));
            if (managerIds.length === 0) {
                 showNotification('يجب اختيار مدير واحد على الأقل للباب المجمع.', 'warning');
                 return;
            }
        }
        
        const newDoor: Door = {
            id: Date.now(),
            name: doorNameInput.value,
            location: doorLocationInput.value,
            status: 'مغلق وآمن',
            accessLevel: addDoorAccessLevelSelect.value as Door['accessLevel'],
            latitude: parseFloat(addDoorLatInput.value) || undefined,
            longitude: parseFloat(addDoorLngInput.value) || undefined,
            type: doorType,
            managerIds: managerIds,
        };
        doors.push(newDoor);
        renderDoors();
        addDoorForm.reset();
        addDoorModal?.classList.remove('active');
        showNotification('تمت إضافة الباب بنجاح!', 'success');
    });
    
    // Form submission for editing a door
    editDoorForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const doorId = parseInt(editDoorIdInput.value, 10);
        const door = doors.find(d => d.id === doorId);
        if (!door || !editDoorTypeSelect || !editDoorManagersList) return;

        door.name = editDoorNameInput.value;
        door.location = editDoorLocationInput.value;
        door.status = editDoorStatusSelect.value as Door['status'];
        door.accessLevel = editDoorAccessLevelSelect.value as Door['accessLevel'];
        door.latitude = parseFloat(editDoorLatInput.value) || undefined;
        door.longitude = parseFloat(editDoorLngInput.value) || undefined;
        door.type = editDoorTypeSelect.value as Door['type'];

        if (door.type === 'مجمع') {
            door.managerIds = Array.from(editDoorManagersList.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => parseInt((cb as HTMLInputElement).value, 10));
             if (door.managerIds.length === 0) {
                 showNotification('يجب اختيار مدير واحد على الأقل للباب المجمع.', 'warning');
                 return;
            }
        } else {
            door.managerIds = undefined;
        }

        renderDoors();
        editDoorModal?.classList.remove('active');
        showNotification('تم تحديث الباب بنجاح!', 'success');
    });

    // Delete door button
    deleteDoorBtn?.addEventListener('click', () => {
        const doorId = parseInt(editDoorIdInput.value, 10);
        if (confirm('هل أنت متأكد من أنك تريد حذف هذا الباب؟ لا يمكن التراجع عن هذا الإجراء.')) {
            doors = doors.filter(d => d.id !== doorId);
            renderDoors();
            editDoorModal?.classList.remove('active');
            showNotification('تم حذف الباب بنجاح!', 'success');
        }
    });

    // Door actions (QR code and settings)
    doorsList?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const qrButton = target.closest('.qr');
        const settingsButton = target.closest('.settings');

        if (qrButton) {
            const doorId = qrButton.getAttribute('data-door-id');
            const doorName = qrButton.getAttribute('data-door-name') || 'الباب';
            const qrData = `VeriAccessDoor:${doorId}`;
            showQrCode(qrData, `رمز QR لـ ${doorName}`);
        }

        if (settingsButton) {
            const doorId = settingsButton.getAttribute('data-door-id');
            if (doorId) openEditModal(parseInt(doorId, 10));
        }
    });
    
    // Door card toggle switch handler
    doorsList?.addEventListener('change', e => {
        const target = e.target as HTMLInputElement;
        if (target.classList.contains('toggle-switch-checkbox')) {
            const doorId = target.dataset.doorId;
            if (doorId) {
                const door = doors.find(d => d.id === parseInt(doorId, 10));
                if (door) {
                    door.status = target.checked ? 'مفتوح' : 'مغلق وآمن';
                    renderDoors(); // Re-render to update status text color
                    showNotification(`تم تحديث حالة الباب ${door.name} إلى ${door.status}.`, 'success');
                }
            }
        }
    });

    // Scan button listener
    scanBtn?.addEventListener('click', startScanner);

    // Geolocation button listeners
    addDoorGetLocationBtn?.addEventListener('click', () => handleGetLocation(addDoorLatInput, addDoorLngInput));
    editDoorGetLocationBtn?.addEventListener('click', () => handleGetLocation(editDoorLatInput, editDoorLngInput));
    
    // Door type select listeners
    addDoorTypeSelect?.addEventListener('change', () => {
        if (addDoorManagersContainer) handleDoorTypeChange(addDoorTypeSelect, addDoorManagersContainer);
    });
    editDoorTypeSelect?.addEventListener('change', () => {
        if (editDoorManagersContainer) handleDoorTypeChange(editDoorTypeSelect, editDoorManagersContainer);
    });

    // Module card navigation
    goToDoorsBtn?.addEventListener('click', () => switchTab('doors'));
    goToWorkBtn?.addEventListener('click', () => showNotification('وحدة مكان العمل قيد التطوير.', 'info'));
    goToGateBtn?.addEventListener('click', () => showNotification('وحدة إدارة الفعاليات قيد التطوير.', 'info'));
    goToRentBtn?.addEventListener('click', () => showNotification('وحدة إدارة الإيجارات قيد التطوير.', 'info'));

    // Profile Actions
    showMyQrBtn?.addEventListener('click', () => {
        const qrData = `VeriAccessUser:${currentUser.id}`;
        showQrCode(qrData, `الرمز الشخصي لـ ${currentUser.name}`);
    });
    accountSettingsBtn?.addEventListener('click', () => showNotification('هذه الميزة قيد التطوير.', 'info'));
    notificationsSettingsBtn?.addEventListener('click', () => showNotification('هذه الميزة قيد التطوير.', 'info'));
    securitySettingsBtn?.addEventListener('click', () => showNotification('هذه الميزة قيد التطوير.', 'info'));
    logoutBtn?.addEventListener('click', () => {
        if (confirm('هل أنت متأكد من أنك تريد تسجيل الخروج؟')) {
            showNotification('تم تسجيل الخروج بنجاح!', 'success');
        }
    });

    // Close modals/call with Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            addDoorModal?.classList.remove('active');
            editDoorModal?.classList.remove('active');
            qrModal?.classList.remove('active');
            stopScanner();
            if (callState !== 'idle') endCall();
        }
    });

    // --- INITIALIZATION ---
    renderDoors();
    renderProfile();
});