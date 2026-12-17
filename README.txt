HOMESTYLE HAVEN — WEBSITE + VISITOR REVIEWS & ARTICLE COMMENTS

EXISTING WEBSITE
- Homepage and four room category pages
- 23 individual long-form article pages
- About, Contact, Privacy Policy, Terms and Disclaimer pages
- Existing CSS and JavaScript assets retained

NEW FEATURES
- Homepage Visitor Reviews with 1–5 star rating
- Article Comments on 23 individual articles
- Visitors can submit without creating an account
- New submissions are pending and appear publicly only after approval

IMPORTANT BACKEND SETUP
This is a GitHub Pages static website. The new review/comment forms require a Supabase project to store submissions. Follow COMMENTS_SETUP_URDU.txt and run SUPABASE_SETUP.sql, then add your Supabase Project URL and anon/public key to assets/supabase-config.js before publishing.
Never put a Supabase service_role or secret key in public website files.

PUBLISH
1. Extract this ZIP.
2. Complete the one-time Supabase setup described in COMMENTS_SETUP_URDU.txt.
3. Upload all files and folders inside the extracted folder to the ROOT of your GitHub Pages repository, preserving folder paths.
4. Commit the changes.
5. Open the live site and test one review and one article comment.

MODERATION
Open Supabase Dashboard > Table Editor. In visitor_reviews or article_comments, change status from pending to approved to publish an entry, or rejected to keep it hidden.

The existing page design and legal pages are retained. Review the Privacy Policy to ensure it accurately explains the storage of visitor-submitted names and feedback.
