
(() => {
    'use strict';

    const RESORT_WHATSAPP = '9779749382153';

    function buildWhatsAppUrl(message) {
        return `https://wa.me/${RESORT_WHATSAPP}?text=${encodeURIComponent(message)}`;
    }

    function openWhatsApp(message) {
       
        window.location.assign(buildWhatsAppUrl(message));
    }

   

    const form = document.querySelector('#bookingForm');
    if (!form) return;

    const interestSelect = form.querySelector('#interest');
    const roomField = form.querySelector('#roomField');
    const safariField = form.querySelector('#safariField');
    const datesRow = form.querySelector('#datesRow');
    const checkinInput = form.querySelector('#checkin');
    const checkoutInput = form.querySelector('#checkout');
    const formError = form.querySelector('#formError');
    const fallback = form.querySelector('#fallback');
    const copyButton = form.querySelector('#copyInquiry');
    let lastInquiry = '';

    // Local calendar date, avoiding UTC midnight date shifts.
    function todayISO() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    checkinInput.min = todayISO();
    checkoutInput.min = todayISO();

    function toggleConditionalFields() {
        const inquiryType = interestSelect.value;
        const safariOnly = inquiryType === 'safari';
        roomField.hidden = safariOnly;
        safariField.hidden = inquiryType === 'room';
        datesRow.hidden = safariOnly;
        checkinInput.required = !safariOnly;
        checkoutInput.required = !safariOnly;

        if (safariOnly) {
            checkinInput.value = '';
            checkoutInput.value = '';
        }
    }

    interestSelect.addEventListener('change', toggleConditionalFields);
    toggleConditionalFields();

    checkinInput.addEventListener('change', () => {
        checkoutInput.min = checkinInput.value || todayISO();
        if (checkoutInput.value && checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = '';
        }
    });

    function showValidationError(message) {
        formError.hidden = false;
        formError.textContent = message;
        window.showRaptiToast?.(message);
    }

    function validateInputs(values) {
        if (!values.name || values.name.length > 120) {
            return 'Please enter your name (maximum 120 characters).';
        }
        if (!values.phone && !values.email) {
            return 'Please provide your WhatsApp number or email address.';
        }
        if (values.phone && !/^[+\d\s().-]{7,25}$/.test(values.phone)) {
            return 'Please enter a valid WhatsApp number.';
        }
        if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            return 'Please enter a valid email address.';
        }
        if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > 50) {
            return 'The number of guests must be between 1 and 50.';
        }
        if (values.interest !== 'safari') {
            if (!values.checkin || !values.checkout) {
                return 'Please select check-in and check-out dates.';
            }
            if (values.checkin < todayISO()) {
                return 'Check-in cannot be in the past.';
            }
            if (values.checkout <= values.checkin) {
                return 'Check-out must be after check-in.';
            }
        }
        return null;
    }

    function composeInquiry(values) {
        const lines = [
            'Hello Rapti Riverview Jungle Resort!',
            'I would like to make a booking inquiry.',
            '',
            `Name: ${values.name}`,
            `Guests: ${values.guests}`,
            `Inquiry type: ${values.interest === 'both' ? 'Room + Safari' : values.interest === 'safari' ? 'Safari Package' : 'Room Stay'}`
        ];

        if (values.interest !== 'safari') {
            lines.push(
                `Preferred room: ${values.room || 'Please advise'}`,
                `Check-in: ${values.checkin}`,
                `Check-out: ${values.checkout}`
            );
        }
        if (values.interest !== 'room') {
            lines.push(`Safari package: ${values.safari || 'Please advise'}`);
        }
        if (values.phone) lines.push(`My WhatsApp: ${values.phone}`);
        if (values.email) lines.push(`My email: ${values.email}`);
        if (values.message) lines.push(`Special requests: ${values.message}`);
        lines.push('', 'Could you please confirm availability and details?');
        return lines.join('\n');
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        formError.hidden = true;
        fallback.hidden = true;

        const data = new FormData(form);
        const values = {
            name: String(data.get('name') || '').trim(),
            phone: String(data.get('whatsapp') || '').trim(),
            email: String(data.get('email') || '').trim(),
            guests: Number(data.get('guests')),
            interest: String(data.get('interest') || 'room'),
            room: String(data.get('room') || ''),
            safari: String(data.get('safari') || ''),
            checkin: String(data.get('checkin') || ''),
            checkout: String(data.get('checkout') || ''),
            message: String(data.get('message') || '').trim().slice(0, 800)
        };

        const error = validateInputs(values);
        if (error) {
            showValidationError(error);
            return;
        }

        lastInquiry = composeInquiry(values);
        fallback.hidden = false;
        openWhatsApp(lastInquiry);
        window.showRaptiToast?.('WhatsApp opened. Please press Send to submit your inquiry.');
    });

    copyButton.addEventListener('click', async () => {
        if (!lastInquiry) return;
        try {
            await navigator.clipboard.writeText(lastInquiry);
        } catch {
            const temporaryInput = document.createElement('textarea');
            temporaryInput.value = lastInquiry;
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            document.execCommand('copy');
            temporaryInput.remove();
        }
        window.showRaptiToast?.('Inquiry copied. Paste it into WhatsApp.');
    });
})();
