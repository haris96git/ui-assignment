import React, { useState } from 'react';
import { images } from "../assets/images";
import FileUploadBox from '../components/shared/FileUploadBox';

const previewImages = [
    "https://via.placeholder.com/500x300?text=Image+2",
    "https://via.placeholder.com/500x300?text=Image+2",
    "https://via.placeholder.com/500x300?text=Image+3",
    "https://via.placeholder.com/500x300?text=Image+4",
    "https://via.placeholder.com/500x300?text=Image+5",
  ];

const HomePage: React.FC = () => {
  const [mainImage, setMainImage] = useState(images.brokenImage);
  const [product, setProduct] = useState({
    name: "",
    description: "",
    sku: "",
    category: "",
    country: "",
    images: [] as File[],
    video: null as File | null,
    brochure: null as File | null,
  });

  const handleChange = (e: any) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation: mandatory fields except video and brochure
    if (
      !product.name ||
      !product.description ||
      !product.sku ||
      !product.category ||
      !product.country ||
      product.images.length === 0
    ) {
      alert("Please fill in all required fields (Images are mandatory, Video & Brochure optional).");
      return;
    }

    console.log("Form submitted:", product);
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* Main Form */}
        <div className="col-lg-7 col-md-9 col-12 p-4">
          <div className="d-inline-flex">
            <img src={images.productImg} alt="#desc" className="pe-2" />
            <h5 className="mb-0">Product Information</h5>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="mb-1">Product Name <span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={product.name}
                onChange={handleChange}
                placeholder="Red Trousers with Blue Button"
                required
              />
            </div>

            <div className="mb-3">
              <label className="mb-1">Short Description <span className="text-danger">*</span></label>
              <textarea
                className="form-control"
                name="description"
                value={product.description}
                onChange={handleChange}
                placeholder="Enter text"
                required
              />
            </div>

            <div className="mb-3">
              <label className="mb-1">SKU/Model Number <span className="text-danger">*</span></label>
              <input
                type="text"
                className="form-control"
                name="sku"
                value={product.sku}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="mb-1">Category <span className="text-danger">*</span></label>
              <select
                className="form-select"
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="clothing">Clothing</option>
                <option value="electronics">Electronics</option>
                <option value="furniture">Furniture</option>
              </select>
            </div>

            <FileUploadBox
                label="Product Images"
                accept="image/png, image/jpeg"
                multiple
                required
                onFilesSelected={(files) =>
                    setProduct((prev) => ({ ...prev, images: files }))
                }
                />

                <FileUploadBox
                label="Product Video (Optional)"
                accept="video/mp4, video/quicktime"
                multiple={false}
                onFilesSelected={(files) =>
                    setProduct((prev) => ({ ...prev, video: files[0] || null }))
                }
                />

                <FileUploadBox
                label="Product Brochure (Optional)"
                accept="application/pdf"
                multiple={false}
                onFilesSelected={(files) =>
                    setProduct((prev) => ({ ...prev, brochure: files[0] || null }))
                }
                />

            <div className="mb-3">
              <label className="mb-1">Country of Origin <span className="text-danger">*</span></label>
              <select
                className="form-select"
                name="country"
                value={product.country}
                onChange={handleChange}
                required
              >
                <option value="">Select Country</option>
                <option value="india">India</option>
                <option value="usa">USA</option>
                <option value="china">China</option>
              </select>
            </div>

            <div className='text-end'>
                <button type="submit" className="save-btn mb-3">
                    Save & Continue Later
                </button>
                <button type="submit" className="continue-btn ms-3">
                    Continue
                    <img src={images.rightArrow} alt="#continue" className='ms-2' />
                </button>
            </div>
          </form>
        </div>

        {/* Preview Panel */}
        <div className="col-lg-4 border-start pt-3 border-bottom">
          <h5>Prodct Information</h5>
          <div className="progress mb-1" style={{ height: '13px' }}>
            <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${10}%`, backgroundColor: "#89C949" }}
            aria-valuenow={10}
            aria-valuemin={0}
            aria-valuemax={100}
            >
            </div>
        </div>
         <div className='mb-5'>Completed 10%</div>

          <div className="container mt-3" style={{width: "360px"}}>
            <div className='d-inline-flex'>
                <img src={images.close} alt="#close" />
                <h5 className="p-0 mb-0 mt-2 ms-2">Preview</h5>
            </div>
            <div className="card border-0" style={{width: "330px"}}>
                <div className="card-body text-center p-0 ">
                    {/* Main Image */}
                    <div className="position-relative">
                        <img
                            src={mainImage}
                            alt="Main Thumbnail"
                            className="img-fluid rounded"
                            style={{ width: "330px", objectFit: "contain" }}
                        />
                        <span className="thumbnail" >
                            Main Thumbnail
                        </span>
                    </div>
                </div>
            </div>
 
            {/* Thumbnails */}
            <div className="d-flex justify-content-center">
                {previewImages.map((img, index) => (
                    <div
                        key={index}
                        className={`rounded me-2 mt-1 ${
                        mainImage === img ? "border-primary" : ""
                        }`}
                        style={{
                        cursor: "pointer",
                        width: "70px",
                        height: "70px",
                        overflow: "hidden",
                        }}
                        onClick={() => setMainImage(img)}
                        >
                            <img
                                src={images.brokenImage}
                                alt={`Thumbnail ${index}`}
                                className="img-fluid"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                    </div>
                ))}
            </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;