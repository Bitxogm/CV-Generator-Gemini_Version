import { vi, describe, it, expect, beforeEach } from 'vitest';
import sgMail from '@sendgrid/mail';
import { EmailService } from '../../../infrastructure/services/EmailService';

vi.mock('@sendgrid/mail', () => ({
  default: {
    setApiKey: vi.fn(),
    send: vi.fn().mockResolvedValue([{}]),
  },
}));

describe('EmailService Unit Tests', () => {
  beforeEach(() => {
    process.env.SENDGRID_API_KEY = 'test-sendgrid-api-key';
    vi.clearAllMocks();
  });

  describe('sendWelcomeEmail', () => {
    it('debe escapar los caracteres HTML en el username para sendWelcomeEmail', async () => {
      const emailService = new EmailService();
      const mockSend = vi.spyOn(sgMail, 'send');

      const unsafeUsername = '<script>alert("xss")</script> & "test" \'user\'';
      const expectedEscaped = '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &quot;test&quot; &#039;user&#039;';

      await emailService.sendWelcomeEmail('user@test.com', unsafeUsername);

      expect(mockSend).toHaveBeenCalledTimes(1);
      const sentParams = mockSend.mock.calls[0][0] as any;
      expect(sentParams.to).toBe('user@test.com');
      expect(sentParams.subject).toBe('🎉 ¡Bienvenido a TalentHub!');
      expect(sentParams.html).toContain(expectedEscaped);
      expect(sentParams.html).not.toContain(unsafeUsername);
    });
  });

  describe('sendCVCreatedEmail', () => {
    it('debe escapar username y cvTitle en el HTML, pero mantener el subject en texto plano sin escapar', async () => {
      const emailService = new EmailService();
      const mockSend = vi.spyOn(sgMail, 'send');

      const unsafeUsername = '<b>Admin</b>';
      const unsafeCvTitle = 'Mi "Gran" <CV> & Perfil';
      
      const expectedEscapedUsername = '&lt;b&gt;Admin&lt;/b&gt;';
      const expectedEscapedCvTitle = 'Mi &quot;Gran&quot; &lt;CV&gt; &amp; Perfil';

      await emailService.sendCVCreatedEmail('user@test.com', unsafeUsername, unsafeCvTitle);

      expect(mockSend).toHaveBeenCalledTimes(1);
      const sentParams = mockSend.mock.calls[0][0] as any;
      expect(sentParams.to).toBe('user@test.com');
      // subject debe mantenerse sin escapar
      expect(sentParams.subject).toBe('✅ CV "Mi "Gran" <CV> & Perfil" guardado correctamente');
      // html debe tener los valores escapados
      expect(sentParams.html).toContain(expectedEscapedUsername);
      expect(sentParams.html).toContain(expectedEscapedCvTitle);
      expect(sentParams.html).not.toContain(unsafeUsername);
      expect(sentParams.html).not.toContain(unsafeCvTitle);
    });
  });
});
