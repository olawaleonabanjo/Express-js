import Subscription from "../models/subscription.model.js";


export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create(...req.body, 
        req.user._id);

    res.status(201).json({ message: "Subscription created successfully", subscription });
  } catch (error) {
    next(error);
  }
};