<?php
/** Email design shared by both forms. */

function mail_escape($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * @param array $mail site_name, source, name, email, phone, rows (label => value), message, received
 */
function build_html_email(array $mail)
{
    $font = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";
    $e    = array_map('mail_escape', array_diff_key($mail, ['rows' => 1]));

    $rows = '';
    foreach ($mail['rows'] as $label => $value) {
        $value = mail_escape($value);
        if ($label === 'Email') {
            $value = '<a href="mailto:' . $value . '" style="color:#c8321f;text-decoration:none;">' . $value . '</a>';
        } elseif ($label === 'Phone') {
            $tel   = preg_replace('/[^0-9+]/', '', $mail['phone']);
            $value = '<a href="tel:' . $tel . '" style="color:#c8321f;text-decoration:none;">' . $value . '</a>';
        }
        $rows .= '<tr>'
            . '<td width="130" valign="top" style="' . $font . 'padding:13px 12px 13px 0;border-bottom:1px solid #eee6e3;font-size:13px;line-height:20px;color:#7d6f6b;">' . mail_escape($label) . '</td>'
            . '<td valign="top" style="' . $font . 'padding:13px 0;border-bottom:1px solid #eee6e3;font-size:15px;line-height:20px;color:#1c1114;font-weight:600;word-break:break-word;">' . $value . '</td>'
            . '</tr>';
    }

    $message = $mail['message'] !== ''
        ? nl2br($e['message'])
        : '<span style="color:#7d6f6b;">No message was added.</span>';

    $reply = 'mailto:' . $e['email'] . '?subject=' . rawurlencode('Re: Your project inquiry');

    return <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>New project inquiry</title>
</head>
<body style="margin:0;padding:0;background:#f4efed;">
<div style="display:none;max-height:0;overflow:hidden;">{$e['name']} sent an inquiry from the {$e['source']}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f4efed">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:10px;overflow:hidden;">
    <tr><td bgcolor="#160d10" style="{$font}padding:30px 32px;border-top:4px solid #f0442e;">
      <div style="font-size:13px;line-height:20px;color:#c9b6b1;">{$e['site_name']}</div>
      <div style="padding-top:6px;font-size:24px;line-height:32px;font-weight:700;color:#fff4ef;">New project inquiry</div>
    </td></tr>
    <tr><td style="{$font}padding:28px 32px 10px;font-size:15px;line-height:24px;color:#4a3d3a;">
      <strong style="color:#1c1114;">{$e['name']}</strong> contacted you through the {$e['source']}.
    </td></tr>
    <tr><td style="padding:0 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">{$rows}</table>
    </td></tr>
    <tr><td style="{$font}padding:26px 32px 0;">
      <div style="font-size:13px;line-height:20px;color:#7d6f6b;padding-bottom:8px;">Project details</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="#faf6f4" style="{$font}padding:18px 20px;border-radius:8px;font-size:15px;line-height:25px;color:#1c1114;word-break:break-word;">{$message}</td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:28px 32px 34px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td bgcolor="#d63420" style="border-radius:6px;">
          <a href="{$reply}" style="{$font}display:inline-block;padding:13px 26px;font-size:15px;line-height:20px;font-weight:600;color:#ffffff;text-decoration:none;">Reply to {$e['name']}</a>
        </td>
      </tr></table>
    </td></tr>
    <tr><td bgcolor="#faf6f4" style="{$font}padding:18px 32px;font-size:12px;line-height:19px;color:#7d6f6b;">
      Received {$e['received']}. Replying to this email goes straight to {$e['email']}.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>
HTML;
}

/** Plain-text copy for mail apps that do not show HTML. */
function build_text_email(array $mail)
{
    $lines = ['NEW PROJECT INQUIRY', 'Sent from the ' . $mail['source'], ''];
    foreach ($mail['rows'] as $label => $value) {
        $lines[] = $label . ': ' . $value;
    }
    $lines[] = '';
    $lines[] = 'Project details:';
    $lines[] = $mail['message'] !== '' ? $mail['message'] : 'No message was added.';
    $lines[] = '';
    $lines[] = 'Received ' . $mail['received'];

    return implode("\n", $lines);
}
