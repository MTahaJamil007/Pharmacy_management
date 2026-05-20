// Strips PII before sending to LLM; caller re-attaches real values after response
export function redactPrescription(data) {
    return {
        ...data,
        lastName:  data.lastName  ? '[REDACTED]' : undefined,
        contactNo: data.contactNo ? '[REDACTED]' : undefined,
        address:   data.address   ? '[REDACTED]' : undefined,
        NIC:       data.NIC       ? '[REDACTED]' : undefined,
        firstName: data.firstName ? (data.firstName[0] + '.') : undefined,
    };
}

export function redactText(text) {
    return text
        .replace(/\b\d{10,13}\b/g, '[PHONE]')
        .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[EMAIL]')
        .replace(/\b\d{5}[-\s]?\d{7}[-\s]?\d\b/g, '[NIC]');
}
