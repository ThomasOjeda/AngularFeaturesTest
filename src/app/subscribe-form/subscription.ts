import { applyWhen, email, max, min, minLength, required, schema, validate } from "@angular/forms/signals";

export interface Subscription {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    sendViaText: boolean;
    sendViaEmail: boolean;
    yearsAsAFan: number;
}

export const initialData: Subscription = {
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    sendViaText: false,
    sendViaEmail: false,
    yearsAsAFan: NaN
};

export const subscriptionSchema = schema<Subscription>((rootPath) => {
    email(rootPath.email, {message: 'Email is not valid'});
    minLength(rootPath.email, 5, {message: 'Email must be at least 5 characters long'});
    required(rootPath.email, {
        message: 'Email is required',
        when: ({ valueOf }) => valueOf(rootPath.sendViaEmail) === true
    });
    applyWhen(rootPath.phone, 
        ({valueOf}) => valueOf(rootPath.sendViaText) === true,
        (phonePath) => {
            required(phonePath, {message: 'Phone number is required when send via text is selected'});
            minLength(phonePath, 10, {message: 'Phone number must be at least 10 digits long'});
        }
    );
    validate(rootPath.sendViaText, (ctx) => {
        const viaText = ctx.value();
        const viaEmail = ctx.valueOf(rootPath.sendViaEmail);
        if (viaEmail || viaText) { return null };
        return {
            kind: 'sendViaMissing',
            message: 'At least one of send via text or send via email must be selected'
        };
    });
    min(rootPath.yearsAsAFan, 0, {message: 'Years as a fan must be at least 0'});
    max(rootPath.yearsAsAFan, 100, {message: 'Years as a fan must be at most 100'});
})