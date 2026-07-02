import { Resend } from 'resend';

// Initialize Resend with key or fallback
const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');

/**
 * Sends a welcome email to the newly signed up user.
 */
export async function sendWelcomeEmail(toEmail: string, name: string) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.log(`[Email MOCK] Welcome Email sent to ${toEmail} for ${name}`);
      return { success: true, mock: true };
    }

    const { data, error } = await resend.emails.send({
      from: 'DROPSHIP <onboarding@resend.dev>',
      to: toEmail,
      subject: 'Welcome to the Future of Shopping! 🔮',
      html: `
        <div style="background-color: #030303; color: #ffffff; font-family: sans-serif; padding: 40px; border-radius: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
          <h1 style="color: #00d2ff; text-align: center; font-size: 2.5rem; letter-spacing: 1px; margin-bottom: 20px;">Welcome to DROPSHIP</h1>
          <p style="font-size: 1.1rem; line-height: 1.6; opacity: 0.9;">Hello <b>${name}</b>,</p>
          <p style="font-size: 1.1rem; line-height: 1.6; opacity: 0.9;">
            Your account has been successfully verified! You've officially entered a cinematic eCommerce experience driven by hyper-curated artificial intelligence.
          </p>
          <div style="text-align: center; margin: 40px 0;">
            <a href="http://localhost:3000" style="background: linear-gradient(90deg, #00d2ff, #0072ff); color: #000000; padding: 15px 35px; border-radius: 10px; font-weight: bold; text-decoration: none; display: inline-block; font-size: 1.1rem; box-shadow: 0 0 20px rgba(0, 210, 255, 0.4);">
              Explore the Catalog
            </a>
          </div>
          <p style="opacity: 0.5; font-size: 0.85rem; text-align: center; margin-top: 40px;">
            If you did not create this account, please ignore this email.<br/>
            © 2026 DROPSHIP Inc. Powered by Google Gemini.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Welcome Email error:', error);
      return { success: false, error };
    }

    return { success: true, data };

  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error('Welcome Email execution fail:', err);
    return { success: false, error: errMsg };
  }
}

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface ShippingAddress {
  fullName: string;
  flatNo: string;
  area: string;
  city: string;
  pincode: string;
}

interface OrderDetails {
  _id: { toString: () => string };
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: ShippingAddress;
}

/**
 * Sends a premium checkout receipt summary email.
 */
export async function sendOrderConfirmationEmail(toEmail: string, orderDetails: OrderDetails) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.log(`[Email MOCK] Order Confirmation sent to ${toEmail} for Order ID: ${orderDetails._id}`);
      return { success: true, mock: true };
    }

    const itemsListHtml = orderDetails.items.map((item: OrderItem) => `
      <tr style="border-bottom: 1px solid #1a1a1a;">
        <td style="padding: 10px 0; opacity: 0.8;">${item.name}</td>
        <td style="padding: 10px 0; text-align: center; opacity: 0.8;">${item.quantity}</td>
        <td style="padding: 10px 0; text-align: right; color: #00d2ff;">₹${item.price * item.quantity}</td>
      </tr>
    `).join('');

    const { data, error } = await resend.emails.send({
      from: 'DROPSHIP <orders@resend.dev>',
      to: toEmail,
      subject: `Order Confirmed! #${orderDetails._id.toString().substring(orderDetails._id.toString().length - 8).toUpperCase()}`,
      html: `
        <div style="background-color: #030303; color: #ffffff; font-family: sans-serif; padding: 40px; border-radius: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #1a1a1a;">
          <h2 style="color: #30d158; text-align: center; margin-bottom: 20px;">🛡️ Order Confirmed</h2>
          <p style="font-size: 1.1rem; opacity: 0.9;">Thank you for your purchase! We've received your payment and are processing your package.</p>
          
          <div style="background: rgba(255,255,255,0.02); border: 1px solid #222; padding: 20px; border-radius: 10px; margin: 30px 0;">
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="border-bottom: 1px solid #333; font-size: 0.9rem; opacity: 0.6;">
                  <th style="text-align: left; padding-bottom: 10px;">Item</th>
                  <th style="text-align: center; padding-bottom: 10px;">Qty</th>
                  <th style="text-align: right; padding-bottom: 10px;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsListHtml}
              </tbody>
            </table>
            <div style="display: flex; justify-content: space-between; margin-top: 20px; border-top: 1px solid #333; padding-top: 20px; font-weight: bold;">
              <span>Total Paid:</span>
              <span style="color: #30d158; font-size: 1.25rem;">₹${orderDetails.totalAmount}</span>
            </div>
          </div>

          <p style="opacity: 0.6; font-size: 0.9rem;">
            Delivery Address:<br/>
            <b>${orderDetails.shippingAddress.fullName}</b><br/>
            ${orderDetails.shippingAddress.flatNo}, ${orderDetails.shippingAddress.area}<br/>
            ${orderDetails.shippingAddress.city} - ${orderDetails.shippingAddress.pincode}
          </p>

          <p style="opacity: 0.4; font-size: 0.85rem; text-align: center; margin-top: 40px;">
            © 2026 DROPSHIP Inc. All rights reserved.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Order Receipt Email error:', error);
      return { success: false, error };
    }

    return { success: true, data };

  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : String(err);
    console.error('Order Receipt Email execution fail:', err);
    return { success: false, error: errMsg };
  }
}
