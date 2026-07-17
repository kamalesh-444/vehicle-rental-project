const db = require("../config/db");

// ================= Dashboard Statistics =================

exports.getDashboard = (req, res) => {
  const ownerId = req.params.ownerId;

  const dashboard = {};

  db.query(
    "SELECT COUNT(*) total FROM vehicles WHERE owner_id=?",
    [ownerId],
    (err, vehicles) => {
      if (err) return res.status(500).json(err);

      dashboard.totalVehicles = vehicles[0].total;

      db.query(
        "SELECT COUNT(*) total FROM bookings WHERE owner_id=?",
        [ownerId],
        (err, bookings) => {
          if (err) return res.status(500).json(err);

          dashboard.totalBookings = bookings[0].total;

          db.query(
            "SELECT COUNT(*) total FROM bookings WHERE owner_id=? AND status='Pending'",
            [ownerId],
            (err, pending) => {
              if (err) return res.status(500).json(err);

              dashboard.pendingBookings = pending[0].total;


              db.query(
                `
                SELECT IFNULL(SUM(total_amount),0) revenue
                FROM bookings
                WHERE owner_id=?
                AND status='Approved'
                `,
                [ownerId],
                (err, revenue) => {
                  if (err) return res.status(500).json(err);

                  dashboard.revenue = revenue[0].revenue;

                  res.json(dashboard);
                }
              );

            }
          );

        }
      );

    }
  );
};




// ================= Recent Bookings =================

exports.getRecentBookings = (req, res) => {
  const ownerId = req.params.ownerId;

  const sql = `
    SELECT
      bookings.id,
      users.name AS customer_name,
      vehicles.vehicle_name,
      bookings.start_date,
      bookings.end_date,
      bookings.total_amount,
      bookings.status
    FROM bookings
    INNER JOIN users
      ON bookings.customer_id = users.id
    INNER JOIN vehicles
      ON bookings.vehicle_id = vehicles.id
    WHERE bookings.owner_id = ?
    ORDER BY bookings.created_at DESC
    LIMIT 5
  `;

  db.query(sql,[ownerId],(err,result)=>{
    if(err){
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};





// ================= Latest Uploaded Vehicles =================

exports.getLatestVehicles = (req,res)=>{
  const ownerId = req.params.ownerId;

  const sql = `
    SELECT
      id,
      vehicle_name,
      brand,
      model,
      price,
      image,
      status,
      location
    FROM vehicles
    WHERE owner_id=?
    ORDER BY id DESC
    LIMIT 5
  `;

  db.query(sql,[ownerId],(err,result)=>{
    if(err){
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};







// ================= Revenue Summary =================

exports.getRevenueSummary = (req,res)=>{
 const ownerId=req.params.ownerId;

 const summary={
    totalRevenue:0,
    todayRevenue:0,
    monthRevenue:0,
    averageBooking:0
 };

 db.query(
 `
 SELECT IFNULL(SUM(total_amount),0) AS totalRevenue
 FROM bookings
 WHERE owner_id=?
 AND status='Approved'
 `,
 [ownerId],
 (err,total)=>{
   if(err)
   return res.status(500).json(err);

   summary.totalRevenue=total[0].totalRevenue;

   db.query(
   `
   SELECT IFNULL(SUM(total_amount),0) AS todayRevenue
   FROM bookings
   WHERE owner_id=?
   AND status='Approved'
   AND DATE(created_at)=CURDATE()
   `,
   [ownerId],
   (err,today)=>{
      if(err)
      return res.status(500).json(err);

      summary.todayRevenue=today[0].todayRevenue;

      db.query(
      `
      SELECT IFNULL(SUM(total_amount),0) AS monthRevenue
      FROM bookings
      WHERE owner_id=?
      AND status='Approved'
      AND MONTH(created_at)=MONTH(CURDATE())
      AND YEAR(created_at)=YEAR(CURDATE())
      `,
      [ownerId],
      (err,month)=>{
        if(err)
        return res.status(500).json(err);

        summary.monthRevenue=month[0].monthRevenue;

        db.query(
        `
        SELECT IFNULL(AVG(total_amount),0) AS averageBooking
        FROM bookings
        WHERE owner_id=?
        AND status='Approved'
        `,
        [ownerId],
        (err,avg)=>{
          if(err)
          return res.status(500).json(err);

          summary.averageBooking =
          Number(avg[0].averageBooking).toFixed(2);

          res.json(summary);
        });
      });
   });
 }
 );
};







// ================= Booking Status Analytics =================

exports.getBookingStatusAnalytics = (req,res)=>{
 const ownerId=req.params.ownerId;

 const analytics={
    approved:0,
    pending:0,
    rejected:0,
    successRate:"0.00"
 };

 db.query(
 `
 SELECT status, COUNT(*) AS total
 FROM bookings
 WHERE owner_id=?
 GROUP BY status
 `,
 [ownerId],
 (err,result)=>{
   if(err){
     console.log(err);
     return res.status(500).json(err);
   }

   result.forEach(item=>{
      if(item.status==="Approved")
      {
        analytics.approved=item.total;
      }

      if(item.status==="Pending")
      {
        analytics.pending=item.total;
      }

      if(item.status==="Rejected")
      {
        analytics.rejected=item.total;
      }
   });

   const total =
   analytics.approved +
   analytics.pending +
   analytics.rejected;

   if(total>0){
     analytics.successRate =
     (
       (analytics.approved / total) * 100
     ).toFixed(2);
   }

   res.json(analytics);
 });
};


// ================= Monthly Revenue Chart =================

exports.getMonthlyRevenue = (req, res) => {
  const ownerId = req.params.ownerId;

  const sql = `
    SELECT 
      MONTHNAME(bookings.created_at) AS month,
      SUM(bookings.total_amount) AS revenue
    FROM bookings
    JOIN vehicles
      ON bookings.vehicle_id = vehicles.id
    WHERE vehicles.owner_id = ?
    AND bookings.status = 'Approved'
    GROUP BY 
      MONTH(bookings.created_at),
      MONTHNAME(bookings.created_at)
    ORDER BY MONTH(bookings.created_at)
  `;

  db.query(sql, [ownerId], (err, result) => {
    if (err) {
      console.log("Monthly Revenue SQL Error:", err);
      return res.status(500).json({
        message: "Database error",
        error: err
      });
    }

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];

    const monthlyRevenue = months.map((month)=>{
      const found = result.find(
        item => item.month === month
      );

      return {
        month: month,
        revenue: found
          ? Number(found.revenue)
          : 0
      };
    });

    res.json(monthlyRevenue);
  });
};