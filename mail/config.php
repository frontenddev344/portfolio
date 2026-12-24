<?php
/**
 * Email settings for both website forms. This is the only file you need to edit.
 *
 * GMAIL SETUP (recommended, about 2 minutes):
 *   1. Sign in to the Gmail account in 'smtp_username' below.
 *   2. Turn on 2-Step Verification: https://myaccount.google.com/security
 *   3. Create an App Password:      https://myaccount.google.com/apppasswords
 *   4. Paste the 16-letter App Password into 'smtp_password'.
 *      (Your normal Gmail password will NOT work.)
 *
 * If 'smtp_password' is left empty, the site uses your hosting server's own
 * PHP mail() function. That works on many hosts, but may land in spam.
 */

return [
    // Where the inquiries are delivered
    'to_email'      => 'devavology12@gmail.com',

    // Name shown as the sender and in the email header
    'site_name'     => 'Portfolio Website',

    // Gmail SMTP
    'smtp_host'     => 'smtp.gmail.com',
    'smtp_port'     => 587,
    'smtp_secure'   => 'tls',   // 'tls' for port 587, 'ssl' for port 465
    'smtp_username' => 'devavology12@gmail.com',
    'smtp_password' => 'ktcm npgt wjmv upjk',      // <-- paste your Gmail App Password here

    // Only used with PHP mail(). Empty = noreply@your-domain
    'from_email'    => '',

    // Time zone for the "received" time in the email
    'timezone'      => 'Asia/Kolkata',
];
