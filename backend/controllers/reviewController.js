const db = require("../config/db");

// =======================
// Add Review
// =======================
exports.addReview = (req, res) => {

    const {
        vehicle_id,
        customer_id,
        rating,
        review
    } = req.body;

    db.query(
        `INSERT INTO reviews
        (vehicle_id,customer_id,rating,review)
        VALUES(?,?,?,?)`,
        [
            vehicle_id,
            customer_id,
            rating,
            review
        ],
        (err) => {

            if(err){
                console.log(err);

                return res.status(500).json({
                    success:false
                });
            }

            res.json({
                success:true,
                message:"Review Added Successfully"
            });

        }
    );

};

// =======================
// Get Reviews
// =======================
exports.getReviews = (req,res)=>{

    db.query(
        `
        SELECT
        reviews.*,
        users.name

        FROM reviews

        JOIN users
        ON reviews.customer_id=users.id

        WHERE vehicle_id=?

        ORDER BY id DESC
        `,
        [req.params.vehicleId],
        (err,result)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(result);

        }
    );

};

// =======================
// Average Rating
// =======================
exports.averageRating=(req,res)=>{

    db.query(
        `
        SELECT
        ROUND(AVG(rating),1) average
        FROM reviews
        WHERE vehicle_id=?
        `,
        [req.params.vehicleId],
        (err,result)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(result[0]);

        }
    );

};