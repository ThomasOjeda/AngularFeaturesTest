import { applyEach, required, schema, SchemaPathTree, validate } from "@angular/forms/signals";

export interface UserProfile {
    firstName: string;
    lastName: string;
    socialLinks: string[];
}

export const initialUserProfile: UserProfile = {
    firstName: '',
    lastName: '',
    socialLinks: []
};

export const userProfileSchema = schema<UserProfile>((rootPath) => {
    applyEach(rootPath.socialLinks, (path) => {
        required(path, {message: 'Social link is required'});
        url(path, {message: 'Social link must be a valid URL'});
    });
});


function url(field: SchemaPathTree<string>, options?: { message?: string }) {
    validate(field, (ctx) => {
        try {
            new URL(ctx.value());
            return null;
        } catch (error) {
            return {
                kind: 'invalidUrl',
                message: options?.message || 'Invalid URL'
            };
        }
    });
}