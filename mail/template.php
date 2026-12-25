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
            . '<th align="left" width="150" valign="top" bgcolor="#faf6f4" style="' . $font . 'padding:12px 14px;border:1px solid #e2d8d5;font-size:13px;line-height:20px;font-weight:600;color:#5c4d49;">' . mail_escape($label) . '</th>'
            . '<td valign="top" bgcolor="#ffffff" style="' . $font . 'padding:12px 14px;border:1px solid #e2d8d5;font-size:14px;line-height:21px;color:#1c1114;font-weight:600;word-break:break-word;">' . $value . '</td>'
            . '</tr>';
    }

    $message = $mail['message'] !== ''
        ? nl2br($e['message'])
        : '<span style="color:#7d6f6b;font-weight:400;">No message was added.</span>';

    $rows .= '<tr>'
        . '<th align="left" width="150" valign="top" bgcolor="#faf6f4" style="' . $font . 'padding:12px 14px;border:1px solid #e2d8d5;font-size:13px;line-height:20px;font-weight:600;color:#5c4d49;">Project details</th>'
        . '<td valign="top" bgcolor="#ffffff" style="' . $font . 'padding:12px 14px;border:1px solid #e2d8d5;font-size:14px;line-height:22px;color:#1c1114;font-weight:400;word-break:break-word;">' . $message . '</td>'
        . '</tr>';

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
    <tr><td style="{$font}padding:26px 32px 16px;font-size:15px;line-height:24px;color:#4a3d3a;">
      <strong style="color:#1c1114;">{$e['name']}</strong> contacted you through the {$e['source']}.
    </td></tr>
    <tr><td style="padding:0 32px;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border:1px solid #e2d8d5;">
        <thead>
          <tr>
            <th align="left" width="150" bgcolor="#160d10" style="{$font}padding:10px 14px;border:1px solid #160d10;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;color:#fff4ef;">Field</th>
            <th align="left" bgcolor="#160d10" style="{$font}padding:10px 14px;border:1px solid #160d10;font-size:12px;line-height:18px;font-weight:700;letter-spacing:0.5px;text-transform:uppercase;color:#fff4ef;">Details</th>
          </tr>
        </thead>
        <tbody>
          {$rows}
        </tbody>
      </table>
    </td></tr>
    <tr><td style="padding:26px 32px 34px;">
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
