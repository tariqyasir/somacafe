import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as fs from 'fs';
import * as path from 'path';
import handlebars from 'handlebars';

@Injectable()
export class MailService {
  async sendMail(
    mailTo: string,
    subject: string,
    mailText: string,
    mailHtml: string,
  ) {
    const message = {
      from: process.env.MAIL_FROM || '"Soma Cafe" <no-reply@localhost>',
      to: mailTo,
      subject: subject,
      text: mailText,
      html: mailHtml,
    };

    // Without SMTP_HOST, mail is written to MAIL_OUTBOX_DIR as .eml files
    // instead of being sent, so reset and invite flows work offline.
    if (!process.env.SMTP_HOST) {
      const transporter = nodemailer.createTransport({
        streamTransport: true,
        buffer: true,
      });
      const res = await transporter.sendMail(message);
      const outbox = process.env.MAIL_OUTBOX_DIR || 'mail-outbox';
      fs.mkdirSync(outbox, { recursive: true });
      const file = path.join(
        outbox,
        `${Date.now()}-${mailTo.replace(/[^a-zA-Z0-9.@_-]/g, '_')}.eml`,
      );
      fs.writeFileSync(file, res.message as Buffer);
      console.log(`Mail written to ${file}`);
      return;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '1025'),
      secure: false, // true for 465, false for other ports
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
        : undefined,
      tls: {
        rejectUnauthorized: false,
      },
    });

    const res = await transporter.sendMail(message);
    console.log('Mail sent', res.messageId);
  }

  async renderTemplate(
    templatePath: string,
    tempalteVars: any,
  ): Promise<string> {
    try {
      const template = await fs.readFileSync(
        `views/${templatePath}.hbs`,
        'utf-8',
      );
      const compiledTemplate = handlebars.compile(template);
      const resCompiled = compiledTemplate(tempalteVars);
      return Promise.resolve(resCompiled);
    } catch (e) {
      console.log('Error while compiling a template for email');
      console.log(e);
    }
  }
}
