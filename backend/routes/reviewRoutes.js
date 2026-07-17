const express=require("express");

const router=express.Router();

const{

addReview,
getReviews,
averageRating

}=require("../controllers/reviewController");

router.post("/add",addReview);

router.get("/:vehicleId",getReviews);

router.get("/average/:vehicleId",averageRating);

module.exports=router;