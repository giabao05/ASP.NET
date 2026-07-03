using System.Net.Mail;
using Microsoft.Extensions.Configuration;

namespace CMS.Backend.Helpers
{
    public class EmailHelper
    {
        private readonly IConfiguration _configuration;

        public EmailHelper(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public void SendEmail(string toEmail, string subject, string body)
        {
            try
            {
                var emailSettings = _configuration.GetSection("EmailSettings");
                string senderEmail = emailSettings["SenderEmail"];
                string senderPassword = emailSettings["SenderPassword"];
                string senderName = emailSettings["SenderName"];
                string smtpServer = emailSettings["SmtpServer"];
                int smtpPort = int.Parse(emailSettings["SmtpPort"] ?? "587");

                if (string.IsNullOrEmpty(senderEmail) || senderEmail == "YOUR_GMAIL_HERE@gmail.com")
                {
                    Console.WriteLine("Vui long cau hinh EmailSettings trong appsettings.json de gui email that.");
                    return;
                }

                var mailMessage = new MailMessage();
                mailMessage.From = new MailAddress(senderEmail, senderName);
                mailMessage.To.Add(toEmail);
                mailMessage.Subject = subject;
                mailMessage.Body = body;
                mailMessage.IsBodyHtml = true;
                mailMessage.BodyEncoding = System.Text.Encoding.UTF8;

                using (var smtpClient = new SmtpClient(smtpServer, smtpPort))
                {
                    smtpClient.Credentials = new System.Net.NetworkCredential(senderEmail, senderPassword);
                    smtpClient.EnableSsl = true;
                    smtpClient.Send(mailMessage);
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Loi gui email: " + ex.Message);
            }
        }
    }
}
