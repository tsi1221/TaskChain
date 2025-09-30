import { Router } from "express";

const router = Router();

// Worker Sign-in with wallet
router.post("/signin", (req, res) => {
  res.send("Worker sign-in");
});

// rtodo add sign verification logic here 


export default router;