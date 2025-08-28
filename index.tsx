/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- TYPE DEFINITIONS ---
declare const QrScanner: any;

interface Door {
    id: number;
    name: string;
    location: string;
    status: 'مفتوح' | 'مغلق وآمن';
    accessLevel: 'عام' | 'مقيد' | 'للموظفين فقط' | 'إداري';
    latitude?: number;
    longitude?: number;
    type: 'فردي' | 'مجمع';
    managerIds?: number[];
}

interface User {
    id: number;
    name: string;
    email: string;
    avatar: string;
}

interface AppData {
    doors: Door[];
    users: User[];
}

interface AppSettings {
    theme: 'light' | 'dark' | 'system';
    language: 'ar' | 'en';
}

// --- TRANSLATIONS ---
const translations: Record<string, Record<string, string>> = {
    ar: {
        app_title: "VeriAccess - منصة إدارة الوصول الذكية",
        app_subtitle: "منصة الوصول الذكية",
        status_connected: "متصل",
        welcome_message: "مرحباً بك، مدير النظام!",
        welcome_submessage: "نظرة سريعة على نظامك اليوم.",
        stat_total_doors: "إجمالي الأبواب",
        stat_active_users: "مستخدم نشط",
        dashboard_modules_title: "وحدات الإدارة",
        module_door_management: "إدارة الأبواب",
        module_workplace: "مكان العمل",
        module_event_management: "إدارة الفعاليات",
        module_rent_management: "إدارة الإيجارات",
        doors_list_title: "قائمة الأبواب",
        btn_add_door: "إضافة باب",
        placeholder_search_doors: "ابحث عن باب بالاسم أو الموقع...",
        scanner_title: "مسح رمز QR للوصول",
        btn_start_scan: "بدء المسح",
        btn_stop_scan: "إيقاف المسح",
        scanner_initial_status: "لم يتم مسح أي رمز بعد.",
        nav_home: "الرئيسية",
        nav_doors: "الأبواب",
        nav_scan: "مسح",
        nav_settings: "الإعدادات",
        settings_title: "الإعدادات",
        settings_account_info: "معلومات الحساب",
        btn_edit: "تعديل",
        btn_save: "حفظ",
        settings_appearance: "المظهر",
        theme_light: "فاتح",
        theme_dark: "داكن",
        theme_system: "تلقائي",
        settings_language: "اللغة",
        settings_data_management: "إدارة البيانات",
        btn_export_data: "تصدير البيانات",
        btn_import_data: "استيراد البيانات",
        btn_reset_app: "إعادة ضبط التطبيق",
        modal_add_door_title: "إضافة باب جديد",
        form_label_door_name: "اسم الباب",
        form_label_name: "الاسم",
        form_label_email: "البريد الإلكتروني",
        form_label_location: "الموقع",
        form_label_door_type: "نوع الباب",
        door_type_individual: "فردي (مدار من قبل مسؤول واحد)",
        door_type_community: "مجمع (مدار من قبل عدة مستخدمين)",
        form_label_door_managers: "مديرو الباب",
        form_label_access_level: "مستوى الوصول",
        access_level_public: "عام",
        access_level_restricted: "مقيد",
        access_level_staff: "للموظفين فقط",
        access_level_admin: "إداري",
        form_label_coords: "الإحداثيات الجغرافية (اختياري)",
        placeholder_latitude: "خط العرض",
        placeholder_longitude: "خط الطول",
        aria_get_location: "جلب الموقع الحالي",
        btn_add: "إضافة",
        modal_edit_door_title: "تعديل الباب",
        form_label_door_status: "حالة الباب",
        door_status_closed: "مغلق وآمن",
        door_status_open: "مفتوح",
        btn_save_changes: "حفظ التغييرات",
        btn_delete_door: "حذف الباب",
        qr_modal_subtitle: "شارك هذا الرمز للوصول.",
        btn_cancel: "إلغاء",
        btn_confirm: "تأكيد",
        empty_state_no_doors: "لا توجد أبواب مضافة حتى الآن. انقر على 'إضافة باب' للبدء!",
        empty_state_no_results: "لا توجد أبواب تطابق البحث عن",
        door_badge_community: "مجمع",
        notification_under_development: "هذه الميزة قيد التطوير.",
        notification_location_success: "تم جلب الموقع بنجاح!",
        notification_location_unsupported: "الموقع الجغرافي غير مدعوم من قبل هذا المتصفح.",
        notification_location_error: "غير قادر على استرداد الموقع. يرجى التحقق من الأذونات.",
        notification_door_added: "تمت إضافة الباب بنجاح!",
        notification_door_updated: "تم تحديث الباب بنجاح!",
        notification_door_deleted: "تم حذف الباب بنجاح!",
        notification_door_status_updated: "تم تحديث حالة الباب",
        notification_profile_updated: "تم تحديث الملف الشخصي بنجاح!",
        notification_data_exported: "تم تصدير البيانات بنجاح!",
        notification_data_imported: "تم استيراد البيانات بنجاح!",
        notification_import_error: "خطأ في ملف الاستيراد. تأكد من أنه ملف JSON صالح.",
        notification_app_reset: "تمت إعادة ضبط التطبيق.",
        confirm_delete_title: "تأكيد الحذف",
        confirm_delete_text: "هل أنت متأكد من أنك تريد حذف هذا الباب؟ لا يمكن التراجع عن هذا الإجراء.",
        confirm_import_title: "تأكيد الاستيراد",
        confirm_import_text: "سيؤدي هذا إلى الكتابة فوق جميع البيانات الحالية. هل أنت متأكد أنك تريد المتابعة؟",
        confirm_reset_title: "تأكيد إعادة الضبط",
        confirm_reset_text: "سيؤدي هذا إلى حذف جميع البيانات والإعدادات بشكل دائم. هل أنت متأكد؟",
        call_incoming: "مكالمة واردة...",
        call_request_access: "يطلب الوصول عبر:",
        call_community_call: "مكالمة واردة لمجمع",
        call_community_notify: "يتم إشعار",
        call_managers: "مديرين",
        call_grant_access_to: "منح الوصول لـ",
        btn_open: "فتح",
        btn_mute: "كتم",
        btn_end: "إنهاء",
        btn_speaker: "مكبر",
        btn_decline: "رفض",
        btn_accept: "قبول",
    },
    en: {
        app_title: "VeriAccess - Smart Access Management",
        app_subtitle: "Smart Access Platform",
        status_connected: "Connected",
        welcome_message: "Welcome, System Admin!",
        welcome_submessage: "A quick overview of your system today.",
        stat_total_doors: "Total Doors",
        stat_active_users: "Active Users",
        dashboard_modules_title: "Management Modules",
        module_door_management: "Door Management",
        module_workplace: "Workplace",
        module_event_management: "Event Management",
        module_rent_management: "Rent Management",
        doors_list_title: "Doors List",
        btn_add_door: "Add Door",
        placeholder_search_doors: "Search for a door by name or location...",
        scanner_title: "Scan QR Code for Access",
        btn_start_scan: "Start Scan",
        btn_stop_scan: "Stop Scan",
        scanner_initial_status: "No code has been scanned yet.",
        nav_home: "Home",
        nav_doors: "Doors",
        nav_scan: "Scan",
        nav_settings: "Settings",
        settings_title: "Settings",
        settings_account_info: "Account Information",
        btn_edit: "Edit",
        btn_save: "Save",
        settings_appearance: "Appearance",
        theme_light: "Light",
        theme_dark: "Dark",
        theme_system: "System",
        settings_language: "Language",
        settings_data_management: "Data Management",
        btn_export_data: "Export Data",
        btn_import_data: "Import Data",
        btn_reset_app: "Reset Application",
        modal_add_door_title: "Add New Door",
        form_label_door_name: "Door Name",
        form_label_name: "Name",
        form_label_email: "Email",
        form_label_location: "Location",
        form_label_door_type: "Door Type",
        door_type_individual: "Individual (Managed by one admin)",
        door_type_community: "Community (Managed by multiple users)",
        form_label_door_managers: "Door Managers",
        form_label_access_level: "Access Level",
        access_level_public: "Public",
        access_level_restricted: "Restricted",
        access_level_staff: "Staff Only",
        access_level_admin: "Administrative",
        form_label_coords: "Geo-coordinates (Optional)",
        placeholder_latitude: "Latitude",
        placeholder_longitude: "Longitude",
        aria_get_location: "Get current location",
        btn_add: "Add",
        modal_edit_door_title: "Edit Door",
        form_label_door_status: "Door Status",
        door_status_closed: "Closed & Secure",
        door_status_open: "Open",
        btn_save_changes: "Save Changes",
        btn_delete_door: "Delete Door",
        qr_modal_subtitle: "Share this code for access.",
        btn_cancel: "Cancel",
        btn_confirm: "Confirm",
        empty_state_no_doors: "No doors added yet. Click 'Add Door' to get started!",
        empty_state_no_results: "No doors match the search for",
        door_badge_community: "Community",
        notification_under_development: "This feature is under development.",
        notification_location_success: "Location fetched successfully!",
        notification_location_unsupported: "Geolocation is not supported by this browser.",
        notification_location_error: "Unable to retrieve location. Please check permissions.",
        notification_door_added: "Door added successfully!",
        notification_door_updated: "Door updated successfully!",
        notification_door_deleted: "Door deleted successfully!",
        notification_door_status_updated: "Door status updated for",
        notification_profile_updated: "Profile updated successfully!",
        notification_data_exported: "Data exported successfully!",
        notification_data_imported: "Data imported successfully!",
        notification_import_error: "Error in import file. Make sure it's a valid JSON.",
        notification_app_reset: "Application has been reset.",
        confirm_delete_title: "Confirm Deletion",
        confirm_delete_text: "Are you sure you want to delete this door? This action cannot be undone.",
        confirm_import_title: "Confirm Import",
        confirm_import_text: "This will overwrite all current data. Are you sure you want to continue?",
        confirm_reset_title: "Confirm Reset",
        confirm_reset_text: "This will permanently delete all data and settings. Are you sure?",
        call_incoming: "Incoming call...",
        call_request_access: "Requesting access via:",
        call_community_call: "Incoming community call for",
        call_community_notify: "Notifying",
        call_managers: "managers",
        call_grant_access_to: "Grant Access to",
        btn_open: "Open",
        btn_mute: "Mute",
        btn_end: "End",
        btn_speaker: "Speaker",
        btn_decline: "Decline",
        btn_accept: "Accept",
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // --- MOCK DATA (for initial setup/reset) ---
    const getInitialData = (): AppData => ({
        users: [
            { id: 101, name: 'مدير النظام', email: 'admin@veriaccess.com', avatar: 'م' },
            { id: 102, name: 'علي حسن', email: 'ali.h@example.com', avatar: 'ع' },
            { id: 103, name: 'فاطمة الزهراء', email: 'fatima.z@example.com', avatar: 'ف' },
            { id: 104, name: 'سارة خالد', email: 'sara.k@example.com', avatar: 'س' },
            { id: 105, name: 'محمد عبدالله', email: 'mo.a@example.com', avatar: 'م' },
        ],
        doors: [
            { id: 1, name: 'الباب الرئيسي', location: 'اللوبي', status: 'مغلق وآمن', accessLevel: 'عام', latitude: 34.0522, longitude: -118.2437, type: 'فردي' },
            { id: 2, name: 'باب غرفة الاجتماعات', location: 'الطابق الثاني', status: 'مفتوح', accessLevel: 'مقيد', type: 'فردي' },
            { id: 3, name: 'باب المختبر', location: 'الطابق السفلي', status: 'مغلق وآمن', accessLevel: 'للموظفين فقط', type: 'فردي' },
            { id: 4, name: 'بوابة العمارة', location: 'المدخل الرئيسي للمبنى B', status: 'مغلق وآمن', accessLevel: 'عام', type: 'مجمع', managerIds: [102, 103, 104, 105] },
        ]
    });

    // --- APPLICATION STATE ---
    let appData: AppData = { doors: [], users: [] };
    let appSettings: AppSettings = { theme: 'system', language: 'ar' };
    let currentUser: User;
    let qrScanner: any = null;
    let callState: 'idle' | 'incoming' | 'active' = 'idle';
    let callPartner: User | null = null;
    let callContextDoor: Door | null = null;
    let callTimerInterval: number | null = null;

    // --- DOM ELEMENT SELECTION ---
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    const notification = document.getElementById('notification');
    const totalDoorsStat = document.getElementById('total-doors-stat');
    const activeUsersStat = document.getElementById('active-users-stat');
    const goToDoorsBtn = document.getElementById('go-to-doors');
    const goToWorkBtn = document.getElementById('go-to-work');
    const goToGateBtn = document.getElementById('go-to-gate');
    const goToRentBtn = document.getElementById('go-to-rent');
    const doorsList = document.getElementById('doors-list');
    const addDoorBtnMain = document.getElementById('add-door-btn-main');
    const searchDoorsInput = document.getElementById('search-doors') as HTMLInputElement;
    const addDoorModal = document.getElementById('add-door-modal');
    const editDoorModal = document.getElementById('edit-door-modal');
    const qrModal = document.getElementById('qr-modal');
    const confirmModal = document.getElementById('confirm-modal');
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
    const qrModalClose = document.getElementById('qr-modal-close');
    const qrModalTitle = document.getElementById('qr-modal-title');
    const qrCodeContainer = document.getElementById('qr-code-container');
    const qrModalText = document.getElementById('qr-modal-text');
    const confirmModalClose = document.getElementById('confirm-modal-close');
    const confirmModalTitle = document.getElementById('confirm-modal-title');
    const confirmModalText = document.getElementById('confirm-modal-text');
    const confirmModalCancelBtn = document.getElementById('confirm-modal-cancel-btn');
    const confirmModalConfirmBtn = document.getElementById('confirm-modal-confirm-btn');
    const videoEl = document.getElementById('camera-preview') as HTMLVideoElement;
    const scanBtn = document.getElementById('scan-btn');
    const scanResult = document.getElementById('scan-result');
    const callScreen = document.getElementById('call-screen');
    const settingsAvatar = document.getElementById('settings-avatar');
    const settingsNameInput = document.getElementById('settings-name') as HTMLInputElement;
    const settingsEmailInput = document.getElementById('settings-email') as HTMLInputElement;
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const themeChoice = document.getElementById('theme-choice');
    const languageChoice = document.getElementById('language-choice');
    const exportDataBtn = document.getElementById('export-data-btn');
    const importDataBtn = document.getElementById('import-data-btn');
    const importFileInput = document.getElementById('import-file-input') as HTMLInputElement;
    const resetAppBtn = document.getElementById('reset-app-btn');
    
    // --- TRANSLATION & THEME ---

    const translateUI = () => {
        const lang = appSettings.language;
        const translationSet = translations[lang];
        document.querySelectorAll<HTMLElement>('[data-translate-key]').forEach(el => {
            const key = el.dataset.translateKey;
            if (key && translationSet[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    (el as HTMLInputElement).placeholder = translationSet[key];
                } else if (el.hasAttribute('aria-label')) {
                    el.setAttribute('aria-label', translationSet[key]);
                } else {
                    el.textContent = translationSet[key];
                }
            }
        });
    };

    const setLanguage = (lang: AppSettings['language']) => {
        appSettings.language = lang;
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        translateUI();
        saveSettingsToLocalStorage();
    };

    const applyTheme = () => {
        const body = document.body;
        body.classList.remove('dark-theme'); // Clear previous theme
        let useDark = false;
        if (appSettings.theme === 'dark') {
            useDark = true;
        } else if (appSettings.theme === 'system') {
            useDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        if (useDark) {
            body.classList.add('dark-theme');
        }
    };
    
    const setTheme = (theme: AppSettings['theme']) => {
        appSettings.theme = theme;
        applyTheme();
        saveSettingsToLocalStorage();
    };

    // --- DATA PERSISTENCE ---
    const saveDataToLocalStorage = () => localStorage.setItem('veriaccess_data', JSON.stringify(appData));
    const saveSettingsToLocalStorage = () => localStorage.setItem('veriaccess_settings', JSON.stringify(appSettings));

    const loadDataFromLocalStorage = () => {
        const storedData = localStorage.getItem('veriaccess_data');
        if (storedData) {
            appData = JSON.parse(storedData);
        } else {
            appData = getInitialData();
            saveDataToLocalStorage();
        }
        currentUser = appData.users[0]; // Assume first user is current user
    };
    
    const loadSettingsFromLocalStorage = () => {
        const storedSettings = localStorage.getItem('veriaccess_settings');
        if(storedSettings) {
            appSettings = JSON.parse(storedSettings);
        }
    };
    
    // --- CORE FUNCTIONS ---
    
    const showNotification = (message: string, type: 'success' | 'error' | 'info' | 'warning') => {
        if (!notification) return;
        notification.textContent = message;
        notification.className = `notification ${type} show`;
        setTimeout(() => notification.classList.remove('show'), 3000);
    };

    const showConfirmModal = (title: string, text: string, onConfirm: () => void) => {
        if (!confirmModal || !confirmModalTitle || !confirmModalText || !confirmModalConfirmBtn || !confirmModalCancelBtn) return;
        
        confirmModalTitle.textContent = title;
        confirmModalText.textContent = text;
        
        const confirmHandler = () => {
            onConfirm();
            confirmModal.classList.remove('active');
            cleanup();
        };

        const cancelHandler = () => {
            confirmModal.classList.remove('active');
            cleanup();
        };
        
        const cleanup = () => {
            confirmModalConfirmBtn.removeEventListener('click', confirmHandler);
            confirmModalCancelBtn.removeEventListener('click', cancelHandler);
            confirmModalClose?.removeEventListener('click', cancelHandler);
        };

        confirmModalConfirmBtn.addEventListener('click', confirmHandler);
        confirmModalCancelBtn.addEventListener('click', cancelHandler);
        confirmModalClose?.addEventListener('click', cancelHandler);

        confirmModal.classList.add('active');
    };
    
    const getTranslation = (key: string, ...args: any[]): string => {
        let text = translations[appSettings.language][key] || key;
        args.forEach((arg, index) => {
            text = text.replace(`{${index}}`, arg);
        });
        return text;
    };

    const renderDoors = (doorsToRender: Door[] = appData.doors) => {
        if (!doorsList) return;
        doorsList.innerHTML = '';

        if (doorsToRender.length === 0) {
            const searchTerm = searchDoorsInput.value;
            const emptyMessage = searchTerm
                ? `${getTranslation('empty_state_no_results')} "${searchTerm}".`
                : getTranslation('empty_state_no_doors');
            
            doorsList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🤷</div>
                    <p>${emptyMessage}</p>
                </div>
            `;
            return;
        }

        doorsToRender.forEach(door => {
            const doorCard = document.createElement('div');
            doorCard.className = 'door-card';

            const managersHtml = door.type === 'مجمع' && door.managerIds
                ? `
                <div class="manager-avatars">
                    ${appData.users
                        .filter(u => door.managerIds!.includes(u.id))
                        .slice(0, 5)
                        .map(u => `<div class="manager-avatar" title="${u.name}">${u.avatar}</div>`)
                        .join('')}
                    ${door.managerIds.length > 5 ? `<div class="manager-avatar" title="${door.managerIds.length - 5} more">+${door.managerIds.length - 5}</div>` : ''}
                </div>
                ` : '';

            doorCard.innerHTML = `
                ${door.type === 'مجمع' ? `<div class="door-badge">${getTranslation('door_badge_community')}</div>` : ''}
                <div class="door-header">
                    <div class="door-info">
                        <h3>${door.name}</h3>
                        <div class="door-status">${door.location} - <b>${getTranslation(`access_level_${door.accessLevel.toLowerCase().replace(' ', '_').replace('فقط', '')}`)}</b></div>
                        ${door.latitude && door.longitude ? `<div class="door-coords">📍 ${door.latitude.toFixed(4)}, ${door.longitude.toFixed(4)}</div>` : ''}
                        <div class="door-status"><span style="color: ${door.status === 'مفتوح' ? 'var(--danger)' : 'var(--success)'}; font-weight: bold;">${getTranslation(door.status === 'مفتوح' ? 'door_status_open' : 'door_status_closed')}</span></div>
                    </div>
                    <div class="door-icon">🚪</div>
                </div>
                ${managersHtml}
                <div class="door-actions">
                    <label class="toggle-switch" title="Toggle status of ${door.name}">
                        <input type="checkbox" class="toggle-switch-checkbox" data-door-id="${door.id}" ${door.status === 'مفتوح' ? 'checked' : ''} aria-label="Toggle status of ${door.name}">
                        <span class="toggle-switch-slider"></span>
                    </label>
                    <button class="action-icon settings" data-door-id="${door.id}" aria-label="Settings for ${door.name}">⚙️</button>
                    <button class="action-icon qr" data-door-id="${door.id}" data-door-name="${door.name}" aria-label="QR Code for ${door.name}">📱</button>
                </div>
            `;
            doorsList.appendChild(doorCard);
        });
    };
    
    const updateDashboardStats = () => {
        if (!totalDoorsStat || !activeUsersStat) return;
        
        const animateCount = (element: HTMLElement, target: number) => {
            let start = 0;
            const duration = 1000;
            if (target === 0) {
                element.textContent = '0';
                return;
            }
            const stepTime = Math.abs(Math.floor(duration / target));
            
            const timer = setInterval(() => {
                start += 1;
                element.textContent = start.toString();
                if (start >= target) {
                    element.textContent = target.toString();
                    clearInterval(timer);
                }
            }, stepTime);
        };
        
        animateCount(totalDoorsStat, appData.doors.length);
        animateCount(activeUsersStat, appData.users.length);
    };

    const renderSettings = () => {
        if (!settingsAvatar || !settingsNameInput || !settingsEmailInput || !themeChoice || !languageChoice) return;
        settingsAvatar.textContent = currentUser.avatar;
        settingsNameInput.value = currentUser.name;
        settingsEmailInput.value = currentUser.email;

        (themeChoice.querySelector(`input[value="${appSettings.theme}"]`) as HTMLInputElement).checked = true;
        (languageChoice.querySelector(`input[value="${appSettings.language}"]`) as HTMLInputElement).checked = true;
    };

    const showQrCode = (data: string, title: string) => {
        if (qrModalTitle) qrModalTitle.textContent = title;
        if (qrCodeContainer) {
            qrCodeContainer.innerHTML = '';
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

    const stopScanner = () => {
        if (qrScanner) {
            qrScanner.stop();
            qrScanner.destroy();
            qrScanner = null;
            if (videoEl) videoEl.style.display = 'none';
            if (scanBtn) scanBtn.textContent = getTranslation('btn_start_scan');
            if (scanResult) scanResult.textContent = getTranslation('scanner_initial_status');
        }
    };

    const startScanner = async () => {
        if (qrScanner) {
            stopScanner();
            return;
        }
        if (!videoEl || !scanBtn || !scanResult) return;
        scanResult.textContent = 'Starting camera...';
        videoEl.style.display = 'block';

        try {
            await QrScanner.hasCamera();
            qrScanner = new QrScanner(
                videoEl,
                (result: { data: string }) => {
                    if (scanResult) scanResult.textContent = `Code found: ${result.data}`;
                    stopScanner();
                    handleScanResult(result.data);
                },
                { highlightScanRegion: true, highlightCodeOutline: true },
            );
            await qrScanner.start();
            if (scanBtn) scanBtn.textContent = getTranslation('btn_stop_scan');
            if (scanResult) scanResult.textContent = 'Searching for code...';
        } catch (error) {
            console.error("QR Scanner Error:", error);
            if (scanResult) scanResult.textContent = 'Error: Cannot access camera.';
            showNotification('Cannot access camera.', 'error');
            stopScanner();
        }
    };

    const handleScanResult = (data: string) => {
        if (data.startsWith('VeriAccessUser:')) {
            const userId = parseInt(data.split(':')[1], 10);
            const user = appData.users.find(u => u.id === userId);
            if (user) {
                showNotification(`QR Code belongs to user: ${user.name}`, 'info');
            } else {
                showNotification('Invalid user QR Code.', 'error');
            }
        } else if (data.startsWith('VeriAccessDoor:')) {
            const doorId = parseInt(data.split(':')[1], 10);
            const door = appData.doors.find(d => d.id === doorId);
            if(door) {
                showNotification(`Access request from '${door.name}'...`, 'info');
                const visitor = appData.users[1]; // Simulate 'Ali Hassan' as the visitor.
                simulateIncomingCall(visitor, door);
            } else {
                showNotification('Invalid door QR Code.', 'error');
            }
        } else {
            showNotification(`QR content: ${data}`, 'info');
        }
    };
    
    const switchTab = (targetId: string) => {
        contentSections.forEach(section => {
            const isActive = section.id === targetId;
            section.classList.toggle('active', isActive);
            if (section.id === 'scanner' && !isActive) stopScanner();
        });
        bottomNavItems.forEach(item => {
            const isActive = item.getAttribute('data-target') === targetId;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-selected', isActive.toString());
        });
    };
    
    const populateManagersList = (container: HTMLElement, door?: Door) => {
        container.innerHTML = '';
        const availableUsers = appData.users.filter(u => u.id !== currentUser.id);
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
    
    const handleDoorTypeChange = (typeSelect: HTMLSelectElement, managersContainer: HTMLElement) => {
        managersContainer.style.display = typeSelect.value === 'مجمع' ? 'block' : 'none';
    };
    
    const openEditModal = (doorId: number) => {
        const door = appData.doors.find(d => d.id === doorId);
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

    const handleGetLocation = (latInput: HTMLInputElement, lngInput: HTMLInputElement) => {
        if (!navigator.geolocation) {
            showNotification(getTranslation('notification_location_unsupported'), 'error');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {
                latInput.value = position.coords.latitude.toString();
                lngInput.value = position.coords.longitude.toString();
                showNotification(getTranslation('notification_location_success'), 'success');
            },
            () => showNotification(getTranslation('notification_location_error'), 'error')
        );
    };

    // --- CALLING SYSTEM FUNCTIONS ---

    const endCall = () => {
        callState = 'idle';
        if (callScreen) {
            callScreen.classList.remove('active');
            callScreen.innerHTML = '';
        }
        if (callTimerInterval) clearInterval(callTimerInterval);
        callTimerInterval = null;
        callPartner = null;
        callContextDoor = null;
    };

    const answerCall = () => {
        if (!callPartner || !callContextDoor) return;
        callState = 'active';
        let callDuration = 0;
        
        const renderActiveCall = () => {
            if (!callScreen || !callPartner || !callContextDoor) return;
            const minutes = Math.floor(callDuration / 60).toString().padStart(2, '0');
            const seconds = (callDuration % 60).toString().padStart(2, '0');
            
            const doorsHtml = appData.doors.map(door => `
                <div class="access-door-item ${door.id === callContextDoor?.id ? 'highlight' : ''}" data-door-id="${door.id}">
                    <span>${door.name}</span>
                    <button class="grant-access-btn" data-door-id="${door.id}">${getTranslation('btn_open')}</button>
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
                            <h4>${getTranslation('call_grant_access_to')} ${callContextDoor.name}:</h4>
                            ${doorsHtml}
                        </div>
                        <div class="call-actions">
                            <button class="call-button secondary" aria-label="Mute">🎤<span>${getTranslation('btn_mute')}</span></button>
                            <button class="call-button decline" id="end-call-btn" aria-label="End Call">📞<span>${getTranslation('btn_end')}</span></button>
                            <button class="call-button secondary" aria-label="Speaker">🔊<span>${getTranslation('btn_speaker')}</span></button>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('end-call-btn')?.addEventListener('click', endCall);
            document.querySelectorAll('.grant-access-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const target = e.target as HTMLButtonElement;
                    const doorId = parseInt(target.dataset.doorId!, 10);
                    const door = appData.doors.find(d => d.id === doorId);
                    if (door && callPartner) showNotification(`Opened '${door.name}' for ${callPartner.name}!`, 'success');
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
        callContextDoor = door;
        if (!callScreen) return;

        let callContextText = `${getTranslation('call_request_access')} <strong>${door.name}</strong>`;
        if (door.type === 'مجمع' && door.managerIds) {
            callContextText = `${getTranslation('call_community_call')} '<strong>${door.name}</strong>'.<br>${getTranslation('call_community_notify')} ${door.managerIds.length} ${getTranslation('call_managers')}.`;
        }

        callScreen.innerHTML = `
             <div class="call-container">
                <div class="caller-info">
                    <div class="avatar">${caller.avatar}</div>
                    <h2>${caller.name}</h2>
                    <p>${getTranslation('call_incoming')}</p>
                    <p class="call-context">${callContextText}</p>
                </div>
                <div class="call-actions">
                    <button class="call-button decline" id="decline-call-btn" aria-label="Decline">📞<span>${getTranslation('btn_decline')}</span></button>
                    <button class="call-button accept" id="accept-call-btn" aria-label="Accept">📞<span>${getTranslation('btn_accept')}</span></button>
                </div>
            </div>
        `;
        callScreen.classList.add('active');
        document.getElementById('accept-call-btn')?.addEventListener('click', answerCall);
        document.getElementById('decline-call-btn')?.addEventListener('click', endCall);
    };

    // --- DATA MANAGEMENT FUNCTIONS ---

    const exportData = () => {
        const dataStr = JSON.stringify(appData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `veriaccess_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showNotification(getTranslation('notification_data_exported'), 'success');
    };

    const importData = (event: Event) => {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target?.result as string);
                // Basic validation
                if (importedData && Array.isArray(importedData.doors) && Array.isArray(importedData.users)) {
                    showConfirmModal(
                        getTranslation('confirm_import_title'),
                        getTranslation('confirm_import_text'),
                        () => {
                            appData = importedData;
                            currentUser = appData.users[0];
                            saveDataToLocalStorage();
                            renderDoors();
                            renderSettings();
                            updateDashboardStats();
                            showNotification(getTranslation('notification_data_imported'), 'success');
                        }
                    );
                } else {
                    throw new Error("Invalid data structure");
                }
            } catch (error) {
                showNotification(getTranslation('notification_import_error'), 'error');
            } finally {
                importFileInput.value = ''; // Reset input
            }
        };
        reader.readAsText(file);
    };

    const resetApplication = () => {
        showConfirmModal(
            getTranslation('confirm_reset_title'),
            getTranslation('confirm_reset_text'),
            () => {
                localStorage.removeItem('veriaccess_data');
                localStorage.removeItem('veriaccess_settings');
                appData = getInitialData();
                currentUser = appData.users[0];
                appSettings = { theme: 'system', language: 'ar' };
                saveDataToLocalStorage();
                setLanguage('ar');
                setTheme('system');
                renderDoors();
                renderSettings();
                updateDashboardStats();
                showNotification(getTranslation('notification_app_reset'), 'success');
            }
        );
    };
    
    // --- EVENT LISTENERS ---

    bottomNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            if (target) switchTab(target);
        });
    });

    addDoorBtnMain?.addEventListener('click', () => {
        if (!addDoorModal || !addDoorManagersList || !addDoorTypeSelect || !addDoorManagersContainer) return;
        addDoorModal.classList.add('active');
        populateManagersList(addDoorManagersList);
        addDoorTypeSelect.value = 'فردي';
        handleDoorTypeChange(addDoorTypeSelect, addDoorManagersContainer);
    });
    addDoorModalClose?.addEventListener('click', () => addDoorModal?.classList.remove('active'));
    editDoorModalClose?.addEventListener('click', () => editDoorModal?.classList.remove('active'));
    qrModalClose?.addEventListener('click', () => qrModal?.classList.remove('active'));

    addDoorForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const doorType = addDoorTypeSelect.value as Door['type'];
        let managerIds: number[] | undefined = undefined;

        if (doorType === 'مجمع') {
            if (!addDoorManagersList) return;
            managerIds = Array.from(addDoorManagersList.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => parseInt((cb as HTMLInputElement).value, 10));
            if (managerIds.length === 0) {
                 showNotification('You must select at least one manager.', 'warning');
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
        appData.doors.push(newDoor);
        saveDataToLocalStorage();
        renderDoors();
        updateDashboardStats();
        addDoorForm.reset();
        addDoorModal?.classList.remove('active');
        showNotification(getTranslation('notification_door_added'), 'success');
    });
    
    editDoorForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const doorId = parseInt(editDoorIdInput.value, 10);
        const doorIndex = appData.doors.findIndex(d => d.id === doorId);
        if (doorIndex === -1 || !editDoorTypeSelect || !editDoorManagersList) return;

        const door = appData.doors[doorIndex];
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
                 showNotification('You must select at least one manager.', 'warning');
                 return;
            }
        } else {
            door.managerIds = undefined;
        }

        saveDataToLocalStorage();
        renderDoors();
        editDoorModal?.classList.remove('active');
        showNotification(getTranslation('notification_door_updated'), 'success');
    });

    deleteDoorBtn?.addEventListener('click', () => {
        const doorId = parseInt(editDoorIdInput.value, 10);
        showConfirmModal(
            getTranslation('confirm_delete_title'), 
            getTranslation('confirm_delete_text'),
            () => {
                appData.doors = appData.doors.filter(d => d.id !== doorId);
                saveDataToLocalStorage();
                renderDoors();
                updateDashboardStats();
                editDoorModal?.classList.remove('active');
                showNotification(getTranslation('notification_door_deleted'), 'success');
            }
        );
    });

    searchDoorsInput?.addEventListener('input', (e) => {
        const searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
        const filteredDoors = appData.doors.filter(door => 
            door.name.toLowerCase().includes(searchTerm) ||
            door.location.toLowerCase().includes(searchTerm)
        );
        renderDoors(filteredDoors);
    });

    doorsList?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const qrButton = target.closest('.qr');
        const settingsButton = target.closest('.settings');

        if (qrButton) {
            const doorId = qrButton.getAttribute('data-door-id');
            const doorName = qrButton.getAttribute('data-door-name') || 'Door';
            const qrData = `VeriAccessDoor:${doorId}`;
            showQrCode(qrData, `QR Code for ${doorName}`);
            if(qrModalText) qrModalText.textContent = getTranslation('qr_modal_subtitle');
        }

        if (settingsButton) {
            const doorId = settingsButton.getAttribute('data-door-id');
            if (doorId) openEditModal(parseInt(doorId, 10));
        }
    });
    
    doorsList?.addEventListener('change', e => {
        const target = e.target as HTMLInputElement;
        if (target.classList.contains('toggle-switch-checkbox')) {
            const doorId = target.dataset.doorId;
            if (doorId) {
                const door = appData.doors.find(d => d.id === parseInt(doorId, 10));
                if (door) {
                    door.status = target.checked ? 'مفتوح' : 'مغلق وآمن';
                    saveDataToLocalStorage();
                    renderDoors();
                    showNotification(`${getTranslation('notification_door_status_updated')} ${door.name}.`, 'success');
                }
            }
        }
    });

    scanBtn?.addEventListener('click', startScanner);
    addDoorGetLocationBtn?.addEventListener('click', () => handleGetLocation(addDoorLatInput, addDoorLngInput));
    editDoorGetLocationBtn?.addEventListener('click', () => handleGetLocation(editDoorLatInput, editDoorLngInput));
    addDoorTypeSelect?.addEventListener('change', () => {
        if (addDoorManagersContainer) handleDoorTypeChange(addDoorTypeSelect, addDoorManagersContainer);
    });
    editDoorTypeSelect?.addEventListener('change', () => {
        if (editDoorManagersContainer) handleDoorTypeChange(editDoorTypeSelect, editDoorManagersContainer);
    });
    goToDoorsBtn?.addEventListener('click', () => switchTab('doors'));
    goToWorkBtn?.addEventListener('click', () => showNotification(getTranslation('notification_under_development'), 'info'));
    goToGateBtn?.addEventListener('click', () => showNotification(getTranslation('notification_under_development'), 'info'));
    goToRentBtn?.addEventListener('click', () => showNotification(getTranslation('notification_under_development'), 'info'));

    // Settings Listeners
    editProfileBtn?.addEventListener('click', () => {
        const isEditing = !settingsNameInput.readOnly;
        if (isEditing) {
            // Save logic
            currentUser.name = settingsNameInput.value;
            currentUser.email = settingsEmailInput.value;
            currentUser.avatar = currentUser.name.charAt(0).toUpperCase();
            saveDataToLocalStorage();
            renderSettings();
            showNotification(getTranslation('notification_profile_updated'), 'success');
            editProfileBtn.innerHTML = `<span>${getTranslation('btn_edit')}</span>`;
        } else {
            // Edit logic
            editProfileBtn.innerHTML = `<span>${getTranslation('btn_save')}</span>`;
        }
        settingsNameInput.readOnly = !isEditing;
        settingsEmailInput.readOnly = !isEditing;
    });

    themeChoice?.addEventListener('change', (e) => {
        const selectedTheme = (e.target as HTMLInputElement).value as AppSettings['theme'];
        setTheme(selectedTheme);
    });

    languageChoice?.addEventListener('change', (e) => {
        const selectedLang = (e.target as HTMLInputElement).value as AppSettings['language'];
        setLanguage(selectedLang);
        // We need to re-render dynamic content that was already on the page
        renderDoors();
    });

    exportDataBtn?.addEventListener('click', exportData);
    importDataBtn?.addEventListener('click', () => importFileInput.click());
    importFileInput?.addEventListener('change', importData);
    resetAppBtn?.addEventListener('click', resetApplication);
    
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => modal.classList.remove('active'));
            stopScanner();
            if (callState !== 'idle') endCall();
        }
    });

    // --- INITIALIZATION ---
    const initializeApp = () => {
        loadSettingsFromLocalStorage();
        loadDataFromLocalStorage();

        setLanguage(appSettings.language); // Applies language and translates
        setTheme(appSettings.theme);       // Applies theme
        
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

        renderDoors();
        renderSettings();
        updateDashboardStats();
    };

    initializeApp();
});
