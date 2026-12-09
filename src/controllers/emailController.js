import { generateEmailTemplate } from "../services/emailService.js";

export const generateEmail = async (req, res, next) => {
  try {
    const { purpose, recipient_name, tone } = req.body || {};

    // Validation
    const fields = {
      purpose,
      recipient_name,
      tone,
    };

    const invalidFields = Object.entries(fields)
      .filter(([key, value]) => {
        const maxLength = {
          purpose: 1500,
          recipient_name: 300,
          tone: 100,
        }[key];

        return (
          typeof value !== "string" || !value.trim() || value.length > maxLength
        );
      })
      .map(([key]) => key);

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid or missing input fields.",
        invalidFields,
      });
    }

    // email generation 
    const result = await generateEmailTemplate({
      purpose: purpose.trim(),
      recipient_name: recipient_name.trim(),
      tone: tone.trim(),
    });

    return res.status(200).json({
      success: true,
      data: {
        email: result.email,
      },
      responseTimeMs: result.responseTimeMs,
    });
  } catch (error) {
    next(error);
  }
};
