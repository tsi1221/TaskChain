import { Router } from "express";

const router = Router();


// User Sign-in route with wallet
// signing a message and verifying the signature
router.post("/signin", (req, res) => {
  res.send("user sign-in");

// Todo:Add sign verification logic here
const hardcodewalletAddress = "0x1234567890abcdef1234567890abcdef12345678";
const token = jwt.sign({ walletAddress: hardcodewalletAddress }, "your_jwt_secret", { expiresIn: '1h' });


});



export default router;