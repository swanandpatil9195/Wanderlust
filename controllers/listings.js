const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
    const { category } = req.query;
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const filter = {};

    if (q) {
       
        const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
        filter.$or = [{ title: regex }, { location: regex }, { country: regex }];
    }

    let allListings;

    if (category === "trending") {
        allListings = await Listing.aggregate([
            { $match: filter },
            { $addFields: { reviewCount: { $size: { $ifNull: ["$reviews", []] } } } },
            { $sort: { reviewCount: -1 } },
            { $limit: 12 },
        ]);
    } else {
        if (category) filter.category = category;
        allListings = await Listing.find(filter);
    }

    res.render("listings/index.ejs", { allListings, category, q });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res, next) => {

    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            },
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you reqested for does not exist");
        return res.redirect("/listings");
    }


    
    res.render("listings/show.ejs", { listing });

};

module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    await newListing.save();
    req.flash("success", "New listing created!");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing you reqested for does not exist");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250")
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {

    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "you dont have permission to edit");
        return res.redirect(`/listings/${id}`);

    }
    Object.assign(listing, req.body.listing);
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };

    }
    await listing.save();
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id)
    console.log(deletedListing)
    req.flash("success", "listing deleted!");
    res.redirect("/listings");
};