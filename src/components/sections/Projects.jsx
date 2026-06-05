"use client";
import React, { useState, useEffect, use } from "react";
import {
  Plus,
  Eye,
  Search,
  Filter,
  Calendar,
  Building2,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  ChevronDown,
  ChevronUp,
  Play,
  Target,
  Users,
  BotIcon,
  Mail,
  Package,
  Star,
  DollarSign,
  UserCheck,
  ArrowLeft,
  Tag,
  Snowflake,
  CalendarDays,
  Timer,
  FolderKanban,
  Globe,
  Phone,
  Copy,
  BarChart3,
  Zap,
  Clock1,
  Clock9,
  Edit,
} from "lucide-react";
import { axiosPublic } from "@/app/api/constant";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { MdEmail } from "react-icons/md";
import { LuBriefcaseBusiness } from "react-icons/lu";
import { resolve } from "path";
import axios from "axios";

export default function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  function getProjectDetails() {
    axiosPublic
      .get("project/getProjects", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setProjects(res.data);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
      });
  }

  useEffect(() => {
    getProjectDetails();
  }, []);

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [collapsedOrgs, setCollapsedOrgs] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const [products, setProducts] = useState([]);
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [senderEmailOptions, setSenderEmailOptions] = useState([]);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  const [newProject, setNewProject] = useState({
    organization: "",
    product: "",
    additionalInfo: "",
    marketResearch: false,
    leadGeneration: false,
    content: false,
    emailOutreach: false,
    tracking: false,
    campaign_name: "",
    seasonal_campaign: false,
    season_name: "",
    start_date: new Date(),
    end_date: "",
    target_campaign: false,
    target_companies: [],
    research_acknowledged: false,
    sender_email: "",
    use_existing_leads: false,
    use_phone: false,
    use_email: true,
    leads_count: 5,
    target_location: [],
    target_industries: [],
    target_segment: [],
    target_sub_segment: [],
    company_size: [],
    job_titles: [],
    business_type: [],
    campaign_offers: "",
    location_input: "",
    industry_input: "",
    segment_input: "",
    sub_segment_input: "",
    business_type_input: "",
    campaign_goals: "",
    market_strategy_detailed: false,
  });

  const [newProduct, setNewProduct] = useState({
    productName: "",
    productDescription: "",
    keyFeatures: "",
    keyBenefits: "",
    differentiators: "",
    pricingTiers: "",
    customerPersona: "",
    productUrls: [""],
    product_offers: "",
    available_platforms: [],
  });

  useEffect(() => {
    axiosPublic
      .get("project/getOrg", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setOrganizations(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    if (newProject.organization) {
      const token = localStorage.getItem("token");
      axiosPublic
        .get(`project/getOrgProd/${newProject.organization}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setProducts(res.data);
        })
        .catch((error) => {
          console.error("Error fetching products:", error);
          setProducts([]);
        });
    } else {
      setProducts([]);
      setNewProject((prev) => ({ ...prev, product: "" }));
    }
    const checkusage = async () => {
      if (newProject.organization) {
        const usageResponse = await axiosPublic.get(
          `user/get-usage/${newProject.organization}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (usageResponse.data.allowedProjects === 0) {
          toast.error(
            "You have reached your campaign limit for this organization. Please upgrade your plan to create more campaigns."
          );
          //   setShowAddForm(false);
          newProject.organization = "";
          return;
        }
      }
    };
    checkusage();
  }, [newProject.organization]);

  const [limitations, setLimitations] = useState({
    allowed_features: {
      market_research: false,
      lead_generation: true,
      content_creation: false,
      email_outreach: true,
      tracking: false,
      seasonal_campaign: false,
      target_campaign: false,
      use_existing_leads: false,
      use_phone: false,
      use_email: true,
      campaign_goals: false,
      market_strategy_detailed: false,
    },
    limits: {
      target_location: 1,
      target_industries: 1,
      target_segment: 1,
      target_sub_segment: 1,
      business_type: 1,
      target_companies: 0,
      leads_count: 100,
      job_titles: 5,
      plan_end_date: null,
    },
  });

  useEffect(() => {
    const orgId = JSON.parse(localStorage.getItem("orgId"));
    const id =
      newProject.organization || (orgId.length > 0 ? orgId[0]?.org_id : "");
    if (id) {
      axiosPublic
        .get(`v1/limitations/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        })
        .then((res) => {
          setLimitations(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [newProject.organization]);

  useEffect(() => {
    if (newProject.organization) {
      axiosPublic
        .get(`tracking/getEmailsByClientId/${newProject.organization}`)
        .then((res) => {
          setSenderEmailOptions(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [newProject.organization]);

  const groupedProjects = projects.reduce((acc, project) => {
    if (!acc[project.company_name]) {
      acc[project.company_name] = [];
    }
    acc[project.company_name].push(project);
    return acc;
  }, {});

  const filteredGroupedProjects = Object.entries(groupedProjects).reduce(
    (acc, [org, orgProjects]) => {
      const filtered = orgProjects.filter((project) => {
        const matchesSearch =
          project?.campaign_name
            ?.toLowerCase()
            ?.includes(searchTerm.toLowerCase()) ||
          project?.company_name
            ?.toLowerCase()
            ?.includes(searchTerm.toLowerCase());
        const matchesStatus =
          statusFilter === "all" ||
          project.status?.toLowerCase() === statusFilter;
        return matchesSearch && matchesStatus;
      });
      if (filtered.length > 0) {
        acc[org] = filtered;
      }
      return acc;
    },
    {}
  );

  async function checkProductsLimits() {
    await axiosPublic
      .get(`v1/product-limitations`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        if (res.data.plan_products >= products.length) {
          setShowAddProductModal(true);
        } else {
          toast.error(
            "You have reached your product limit for this organization. Please upgrade your plan to add more products."
          );
        }
      });
  }

  const handleAddProduct = async () => {
    const id = toast.loading(isEditingProduct ? "Updating product..." : "Adding product...");
    try {
      const productData = {
        ...(isEditingProduct && { product_id: newProject.product }),
        org_id: newProject.organization,
        product_name: newProduct.productName,
        product_services_description: newProduct.productDescription,
        key_features: newProduct.keyFeatures,
        key_benefits: newProduct.keyBenefits,
        differentiators: newProduct.differentiators,
        pricing_tiers: newProduct.pricingTiers,
        customer_persona: newProduct.customerPersona,
        product_data: {
          product_offers: newProduct.product_offers || "",
          available_platforms: newProduct.available_platforms || [],
        },
      };

      const token = localStorage.getItem("token");
      let response;

      if (isEditingProduct) {
        response = await axiosPublic.put(
          `onboarding/updateProducts/${newProject.product}`,
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        response = await axiosPublic.post(
          "project/create-product",
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      if (response.status === 201 || response.status === 200) {
        toast.update(id, {
          render: isEditingProduct ? "Product updated successfully!" : "Product added successfully!",
          status: "success",
          autoClose: 3000,
          isLoading: false,
          theme: "colored",
        });
        const updatedProducts = await axiosPublic.get(
          `project/getOrgProd/${newProject.organization}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProducts(updatedProducts.data);
        handleCancelProductForm();
      }
    } catch (error) {
      console.error(isEditingProduct ? "Error updating product:" : "Error adding product:", error);
      toast.update(id, {
        render: isEditingProduct ? "Error updating product. Please try again." : "Error adding product. Please try again.",
        status: "error",
        autoClose: 3000,
        isLoading: false,
        theme: "colored",
      });
    }
  };

  const handleEditProductClick = async (productId) => {
    // console.log("Edit clicked for product ID:", productId); // Debug log
    if (!productId) {
      console.error("No product ID provided!");
      return;
    }

    // We set the current product as selected when editing
    setNewProject(prev => {
      // console.log("Setting newProject product to:", productId);
      return { ...prev, product: productId };
    });
    setShowProductDropdown(false);

    setIsEditingProduct(true);

    try {
      const token = localStorage.getItem("token");
      const response = await axiosPublic.get(`onboarding/getProductById/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data && response.data.data) {
        const data = response.data.data;
        setNewProduct({
          productName: data.product_name || "",
          productDescription: data.product_services_description || "",
          keyFeatures: data.key_features || "",
          keyBenefits: data.key_benefits || "",
          differentiators: data.differentiators || "",
          pricingTiers: data.pricing_tiers || "",
          customerPersona: data.customer_persona || "",
          productUrls: data.product_urls || [""],
          product_offers: data.product_data?.product_offers || "",
          available_platforms: data.product_data?.available_platforms || []
        });
        setShowAddProductModal(true);
      } else {
        throw new Error("No data found");
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("Failed to fetch product details");
      setIsEditingProduct(false);
    }
  };
  const addItemToArray = (field, inputField, value) => {
    if (value && !newProject[field]?.includes(value)) {
      const updatedArray = [...(newProject[field] || []), value];
      setNewProject({
        ...newProject,
        [field]: updatedArray,
        [inputField]: "",
      });
    }
  };

  const removeItemFromArray = (field, value) => {
    if (
      field === "target_industries"
    ) {
      const updatedArray = newProject[field].filter(
        (item) => item.name !== value
      );
      setNewProject({ ...newProject, [field]: updatedArray });
    } else {
      const updatedArray = newProject[field].filter((item) => item !== value);
      setNewProject({ ...newProject, [field]: updatedArray });
    }
  };
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [campaignSummary, setCampaignSummary] = useState(null);
  const [summaryId, setSummaryId] = useState(null);

  const handleSubmitProject = async (proceedWithSummary = false) => {
    try {
      const validateFields = () => {
        const errors = [];

        if (!newProject.organization) {
          errors.push("Organization is required");
        }
        if (!newProject.product) {
          errors.push("Product is required");
        }
        if (!newProject.campaign_name) {
          errors.push("Campaign Name is required");
        }
        if (!newProject.start_date) {
          errors.push("Start Date is required");
        }
        if (!newProject.end_date) {
          errors.push("End Date is required");
        }
        if (!newProject.sender_email) {
          errors.push("Sender Email is required");
        }
        if (newProject.seasonal_campaign && !newProject.season_name) {
          errors.push("Season Name is required for seasonal campaigns");
        }

        if (newProject.start_date && newProject.end_date) {
          const startDate = new Date(newProject.start_date);
          const endDate = new Date(newProject.end_date);
          if (startDate > endDate) {
            errors.push("Start Date must be before or equal to End Date");
          }
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (startDate < today) {
            errors.push("Start Date cannot be in the past");
          }
        }

        return errors;
      };

      const validationErrors = validateFields();
      if (validationErrors.length > 0) {
        validationErrors.forEach((error) => {
          toast.error(error);
        });
        return;
      }

      setLoading(true);

      if (proceedWithSummary && summaryId) {
        const projectData = {
          org_id: newProject.organization,
          product_id: newProject.product,
          additional_info: newProject.additionalInfo || "",
          // market_research: newProject.marketResearch ? 'manual' : 'auto',
          market_research: "manual",
          lead_gen: "manual",
          content: newProject.content ? "manual" : "auto",
          outreach: newProject.emailOutreach ? "manual" : "auto",
          tracking: newProject.tracking ? "manual" : "auto",
          campaign_strategy: "manual",
          status: "active",
          campaign_name: newProject.campaign_name,
          seasonal_campaign: newProject.seasonal_campaign,
          season_name: newProject.seasonal_campaign
            ? newProject.season_name
            : null,
          start_date: newProject.start_date,
          end_date: newProject.end_date,
          to_target: newProject.target_campaign,
          target_organizations: newProject.target_campaign
            ? newProject.target_companies
            : [],
          //email_config: newProject.sender_email,
          email_config: newProject.sender_email || "no_email",
          use_org_leads: newProject.use_existing_leads,
          is_phone: newProject.use_phone,
          is_email: newProject.use_email,
          no_of_leads: newProject.leads_count,
          summary_id: summaryId,
          research_type: newProject.market_strategy_detailed ? 1 : 0,
          campaign_data: {
            target_location: newProject.target_location,
            target_industries: newProject.target_industries ? newProject.target_industries : [],
            target_segment: newProject.target_segment,
            target_sub_segment: newProject.target_sub_segment,
            business_type: newProject.business_type,
            campaign_offers: newProject.campaign_offers,
            campaign_goal: newProject.campaign_goals,
            job_titles: newProject.job_titles,
            company_size: newProject.company_size,
          },
        };
        // console.log(projectData);

        // console.log("Creating project with data:", projectData);
        const token = localStorage.getItem("token");
        const response = await axiosPublic.post(
          "project/create-project",
          projectData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.status === 201) {
          const body = {
            projectPhase: true,
            execid: response.data.project.execid,
          };
          axiosPublic.post("project/start-project", body, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          });
          setTimeout(() => {
            toast.success("Campaign created successfully!");
          }, 2000);

          setNewProject({
            organization: "",
            product: "",
            additionalInfo: "",
            marketResearch: false,
            leadGeneration: false,
            content: false,
            emailOutreach: false,
            tracking: false,
            campaign_name: "",
            seasonal_campaign: false,
            season_name: "",
            start_date: "",
            end_date: "",
            target_campaign: false,
            target_companies: [],
            research_acknowledged: false,
            sender_email: "",
            target_location: [],
            target_industries: [],
            target_segment: [],
            target_sub_segment: [],
            business_type: [],
            job_titles: [],
            company_size: [],
            campaign_offers: "",
            location_input: "",
            industry_input: "",
            segment_input: "",
            sub_segment_input: "",
            business_type_input: "",
            campaign_goals: "",
            market_strategy_detailed: false,
          });

          getProjectDetails();
          setShowAddForm(false);
          setShowSummaryModal(false);
          setCampaignSummary(null);
          setSummaryId(null);
        }
        setLoading(false);
        return;
      }

      const summaryData = {
        org_id: newProject.organization,
        product_id: newProject.product,
        campaign_name: newProject.campaign_name,
        seasonal_campaign: newProject.seasonal_campaign,
        season_name: newProject.seasonal_campaign
          ? newProject.season_name
          : null,
        start_date: newProject.start_date,
        end_date: newProject.end_date,
        offer: newProject.campaign_offers,
        pricing_tiers: [],
        target_campaign: newProject.target_campaign,
        target_companies: newProject.target_campaign
          ? newProject.target_companies
          : [],
        //sender_email: newProject.sender_email,
        //sender_email: 'no email',
        sender_email: newProject.sender_email || "no_email",
        use_existing_leads: newProject.use_existing_leads,
        use_phone: newProject.use_phone,
        use_email: newProject.use_email,
        leads_count: newProject.leads_count,
        target_location: newProject.target_location,
        target_industries: newProject.target_industries ? newProject.target_industries : [],
        target_segment: newProject.target_segment,
        job_titles: newProject.job_titles,
        company_size: newProject.company_size,
        target_sub_segment: newProject.target_sub_segment,
        business_type: newProject.business_type,
        additionalInfo: newProject.additionalInfo,
        marketResearch: newProject.marketResearch,
        leadGeneration: newProject.leadGeneration,
        content: newProject.content,
        emailOutreach: newProject.emailOutreach,
        tracking: newProject.tracking,
      };

      // console.log("Calling summary API with:", summaryData);

      const summaryResponse = await axiosPublic.post(
        "/campaigns/summary",
        summaryData,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      const SenderEmail = summaryResponse.data.sender_email;
      localStorage.setItem("campaignId", SenderEmail);

      if (summaryResponse.status === 201) {
        setCampaignSummary(summaryResponse.data.summary_html.summary);
        setSummaryId(summaryResponse.data.saved_id);
        setShowSummaryModal(true);
      } else {
        throw new Error("Failed to generate campaign summary");
      }
    } catch (error) {
      console.error("Error:", error);

      if (error.response) {
        const errorMessage =
          error.response.data?.message || "Server error occurred";
        toast.error(`Error: ${errorMessage}`);
      } else if (error.request) {
        toast.error("Network error. Please check your connection.");
      } else {
        toast.error("Error processing request. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancelForm = () => {
    setNewProject({
      organization: "",
      product: "",
      additionalInfo: "",
      marketResearch: false,
      leadGeneration: false,
      content: false,
      emailOutreach: false,
      tracking: false,
      campaign_name: "",
      seasonal_campaign: false,
      season_name: "",
      start_date: "",
      end_date: "",
      target_campaign: false,
      target_companies: [],
      research_acknowledged: false,
      sender_email: "",
      use_existing_leads: false,
      use_phone: false,
      use_email: true,
      leads_count: 5,
      // Reset new fields
      target_location: [],
      target_industries: [],
      target_segment: [],
      target_sub_segment: [],
      business_type: [],
      campaign_offers: "",
      location_input: "",
      industry_input: "",
      segment_input: "",
      sub_segment_input: "",
      business_type_input: "",
      campaign_goals: "",
      market_strategy_detailed: false,
    });
    setShowAddForm(false);
  };

  const handleCancelProductForm = () => {
    setNewProduct({
      productName: "",
      productDescription: "",
      keyFeatures: "",
      keyBenefits: "",
      differentiators: "",
      pricingTiers: "",
      customerPersona: "",
      productUrls: [""],
      product_offers: "",
      available_platforms: [],
    });

    setIsEditingProduct(false);
    setShowAddProductModal(false);
  };

  const handleViewProject = (project) => {
    router.push(`/Projects?execId=${project.execid}&step=${project.status}`);
  };

  const createproject = async () => {
    setShowAddForm(true);
  };

  const toggleOrgCollapse = (org) => {
    setCollapsedOrgs((prev) => ({
      ...prev,
      [org]: !prev[org],
    }));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "started":
        return <Play className="w-4 h-4 text-blue-600" />;
      case "market research":
        return <Target className="w-4 h-4 text-purple-600" />;
      case "leads":
        return <Users className="w-4 h-4 text-orange-600" />;
      case "email outreach":
        return <Mail className="w-4 h-4 text-indigo-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case "completed":
        return `${baseClasses} bg-green-100 text-green-800`;
      case "started":
        return `${baseClasses} bg-blue-100 text-blue-800`;
      case "market research":
        return `${baseClasses} bg-purple-100 text-purple-800`;
      case "leads":
        return `${baseClasses} bg-orange-100 text-orange-800`;
      case "email outreach":
        return `${baseClasses} bg-indigo-100 text-indigo-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const [selectedProject1, setSelectedProject1] = useState(null);
  const [flippedCards, setFlippedCards] = useState(new Set()); // Track flipped cards
  const [projectDetails, setProjectDetails] = useState({}); // Store details for multiple projects
  const [loadingCards, setLoadingCards] = useState(new Set()); // Track loading state for each card
  const [errorMessages, setErrorMessages] = useState({}); // Store error messages for each project

  const handleFlipCard = async (project) => {
    const projectId = project.execid;

    if (flippedCards.has(projectId)) {
      setFlippedCards((prev) => {
        const newSet = new Set(prev);
        newSet.delete(projectId);
        return newSet;
      });
      return;
    }

    if (!projectDetails[projectId]) {
      setLoadingCards((prev) => new Set(prev).add(projectId));

      try {
        const response = await axiosPublic.get(
          `v1/analytics/campaign/${project.execid}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.data.success === false) {
          setErrorMessages((prev) => ({
            ...prev,
            [projectId]: response.data.message,
          }));
        } else {
          setProjectDetails((prev) => ({
            ...prev,
            [projectId]: response.data.data,
          }));
          setErrorMessages((prev) => {
            const newErrors = { ...prev };
            delete newErrors[projectId];
            return newErrors;
          });
        }
      } catch (error) {
        console.error("Error fetching project details:", error);
        const msg =
          error.response?.data?.message || "Failed to load project details";
        setErrorMessages((prev) => ({
          ...prev,
          [projectId]: msg,
        }));
      } finally {
        setLoadingCards((prev) => {
          const newSet = new Set(prev);
          newSet.delete(projectId);
          return newSet;
        });
      }
    }

    setFlippedCards((prev) => new Set(prev).add(projectId));
  };

  function copyToClipboard(text) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.success("Copied to clipboard!");
      })
      .catch((err) => {
        toast.error("Failed to copy!");
      });
  }

  const cardStyles = `
  .flip-card {
    perspective: 1000px;
    height: 180px; /* Fixed height for consistent flipping */
  }
  
  .flip-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.6s;
    transform-style: preserve-3d;
  }
  
  .flip-card.flipped .flip-card-inner {
    transform: rotateY(180deg);
  }
  
  .flip-card-front, .flip-card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 1rem;
    display: flex;
    flex-direction: column;
  }
  
  .flip-card-back {
    transform: rotateY(180deg);
    padding: 1rem;
  }
`;

  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loadingCompanies, setLoadingCompanies] = useState(false);

  const handleCompanySearch = async () => {
    const companyName = newProject.company_input?.trim();
    if (!companyName) {
      setShowResults(false);
      setSearchResults([]);
      return;
    }

    try {
      setLoadingCompanies(true);

      const response = await axios.get(
        "http://localhost:8445/get-org",
        {
          params: {
            q_organization_name: companyName,
          },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const results = response.data.organization_data || [];
      setSearchResults(results);
      setShowResults(true);
    } catch (err) {
      console.error("Company search failed", err);
      setSearchResults([]);
      setShowResults(false);
    } finally {
      setLoadingCompanies(false);
    }
  };

  const handleSelectCompany = (org) => {
    const companyExists = newProject.target_companies?.some(
      (company) => company.id === org.id
    );

    console.log(org.organization_id ? org.organization_id : org.id);

    if (!companyExists) {
      setNewProject({
        ...newProject,
        target_companies: [
          ...(newProject.target_companies || []),
          {
            id: org.organization_id ? org.organization_id : org.id,
            name: org.name,
          },
        ],
        company_input: "",
      });
    }
    setShowResults(false);
    setSearchResults([]);
  };

  const [locationSearchResults, setLocationSearchResults] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [showLocationResults, setShowLocationResults] = useState(false);

  const [industrySearchResults, setIndustrySearchResults] = useState([]);
  const [loadingIndustries, setLoadingIndustries] = useState(false);
  const [showIndustryResults, setShowIndustryResults] = useState(false);

  const [jobTitleSearchResults, setJobTitleSearchResults] = useState([]);
  const [loadingJobTitles, setLoadingJobTitles] = useState(false);
  const [showJobTitleResults, setShowJobTitleResults] = useState(false);

  const [showBusinessTypeDropdown, setShowBusinessTypeDropdown] =
    useState(false);

  const businessTypeOptions = [
    "B2B",
    "B2C",
    "B2B2C",
    "E-commerce",
    "Fintech",
    "D2C",
    "Non-Profit",
    "SaaS",
    "Consulting",
    "Services",
    "Retail",
  ];


  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(this, args);
      }, delay);
    };
  };

  const fetchTagResults = async (
    query,
    kind,
    setLoadingState,
    setResultState,
    setShowResultsState
  ) => {
    if (!query || query.length < 2) {
      setResultState([]);
      setShowResultsState(false);
      setLoadingState(false);
      return;
    }

    setLoadingState(true);
    setShowResultsState(true);

    try {
      const response = await axios.get(
        `http://localhost:8445/apollo/tags/search?q_tag_fuzzy_name=${query}&kind=${kind}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const results = response.data?.tags || [];
      setResultState(results);
    } catch (err) {
      console.error(`Tag search failed for kind: ${kind}`, err);
      setResultState([]);
    } finally {
      setLoadingState(false);
    }
  };


  const debouncedLocationSearch = React.useMemo(
    () =>
      debounce(
        (query) =>
          fetchTagResults(
            query,
            "location",
            setLoadingLocations,
            setLocationSearchResults,
            setShowLocationResults
          ),
        300
      ),
    []
  );

  const debouncedIndustrySearch = React.useMemo(
    () =>
      debounce(
        (query) =>
          fetchTagResults(
            query,
            "linkedin_industry",
            setLoadingIndustries,
            setIndustrySearchResults,
            setShowIndustryResults
          ),
        300
      ),
    []
  );

  const debouncedJobTitleSearch = React.useMemo(
    () =>
      debounce(
        (query) =>
          fetchTagResults(
            query,
            "person_title",
            setLoadingJobTitles,
            setJobTitleSearchResults,
            setShowJobTitleResults
          ),
        300
      ),
    []
  ); // FIX: Using 'person_title' kind

  const handleSelectTag = (
    location,
    fieldName,
    setResultsState,
    setShowResultsState
  ) => {
    // Use display_name for the value stored in the tag array
    const tagName = location.display_name.trim();
    const tagId = location.id;

    if (!tagName) {
      setResultsState([]);
      setShowResultsState(false);
      return;
    }

    let itemToStore;
    let isAlreadySelected = false;

    // Check if the field is for Target Industries (array of objects)
    if (fieldName === "target_industries") {
      itemToStore = { id: tagId, name: tagName };
      // Check if an object with this name already exists
      isAlreadySelected = newProject[fieldName]?.some(
        (item) => item.name === tagName
      );
    } else {
      // For all other fields (Target Location, Job Titles, etc.), store the name string
      itemToStore = tagName;
      // Check if the string already exists
      isAlreadySelected = newProject[fieldName]?.includes(tagName);
    }

    if (!isAlreadySelected) {
      const updatedArray = [...(newProject[fieldName] || []), itemToStore];

      let inputFieldName = "";
      if (fieldName === "target_location") {
        inputFieldName = "location_input";
      } else if (fieldName === "target_industries") {
        inputFieldName = "industry_input";
      } else if (fieldName === "job_titles") {
        inputFieldName = "job_title_input";
      }

      setNewProject((prev) => ({
        ...prev,
        [fieldName]: updatedArray,
        [inputFieldName]: "", // Reset the specific input field
      }));
    }
    setResultsState([]);
    setShowResultsState(false);
  };

  // ... (Rest of the code, including handleSelectBusinessType)
  // ⭐ Business Type Handler (for multi-select)
  const handleSelectBusinessType = (type) => {
    let lowertype = type.toLowerCase();
    const isSelected = newProject.business_type?.includes(lowertype);
    let updated;

    if (isSelected) {
      updated = newProject.business_type.filter((t) => t !== lowertype);
    } else if (
      newProject.business_type.length < limitations.limits.business_type
    ) {
      updated = [...(newProject.business_type || []), lowertype];
    } else {
      toast.error(
        `Upgrade to add more than ${limitations.limits.business_type} business types.`
      );
      return;
    }

    setNewProject((prev) => ({
      ...prev,
      business_type: updated,
    }));
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-2">
        <div className="max-w-6xl mx-auto">
          <div
            className={`bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-4 mb-4 relative overflow-hidden ${showAddForm ? "hidden" : "block"
              }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0056D2]/5 via-transparent to-blue-500/5"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#0056D2]/10 to-transparent rounded-full -mr-16 -mt-16"></div>
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#0056D2] via-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-200">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-xs mb-1 font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Campaigns Dashboard
                  </h1>
                  <p className="text-xs text-gray-600  font-medium">
                    Manage and track your campaigns
                  </p>
                </div>
              </div>
              <button
                onClick={() => createproject()}
                className="bg-gradient-to-r from-[#0056D2] to-blue-600 text-white px-3 py-2 rounded-2xl text-xs font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center space-x-2"
              >
                <Plus className="w-3 h-3" />
                <span className="text-xs">Add Campaign</span>
              </button>
            </div>
          </div>

          {showAddForm && (
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 p-6 mb-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCancelForm}
                    className="w-8 h-8 flex items-center justify-center rounded-2xl hover:bg-gray-100 transition-all duration-200 group"
                  >
                    <ArrowLeft className="w-4 h-4 text-gray-600 group-hover:text-[#0056D2] transition-colors" />
                  </button>
                  <h2 className="text-xs font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Create New Campaign
                  </h2>
                </div>
              </div>

              <form className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-[#0056D2] to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900">
                      Organization & Product Setup
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    {/* Organization Field */}
                    <div className="flex flex-col">
                      <label className="block text-xs font-bold text-gray-800 mb-2 leading-none py-1">
                        Organization <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={newProject.organization}
                        disabled={!!campaignSummary}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            organization: e.target.value,
                          })
                        }
                        className="w-full h-[42px] px-3 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200 outline-none"
                      >
                        <option value="">Select your organization</option>
                        {organizations.map((org) => (
                          <option key={org.org_id} value={org.org_id}>
                            {org.company_name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Product Field */}
                    <div className={`flex flex-col transition-opacity duration-300 ${newProject.organization ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                      <div className="flex items-center justify-between mb-2 py-1">
                        <label className="text-xs font-bold text-gray-800 leading-none">
                          Product <span className="text-red-500">*</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => checkProductsLimits()}
                          className="text-[11px] text-[#0056D2] hover:text-blue-700 font-bold px-1 transition-colors leading-none"
                        >
                          + Add New Product
                        </button>
                      </div>

                      <div className="relative">
                        <div
                          onClick={() => !campaignSummary && setShowProductDropdown(!showProductDropdown)}
                          className={`w-full h-[42px] px-3 text-xs border border-gray-200 rounded-xl bg-white shadow-sm flex items-center justify-between cursor-pointer transition-all duration-200 ${campaignSummary ? "opacity-60 cursor-not-allowed" : "hover:border-[#0056D2]"
                            } ${showProductDropdown ? "border-[#0056D2] ring-2 ring-[#0056D2]/20" : ""}`}
                        >
                          <span className={`truncate mr-2 ${!newProject.product ? "text-gray-500" : "text-gray-900"}`}>
                            {newProject.product
                              ? products.find((p) => p.product_id === newProject.product)?.product_name || "Select product to promote"
                              : "Select product to promote"}
                          </span>
                          <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        </div>

                        {showProductDropdown && (
                          <>
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-30 max-h-60 overflow-y-auto py-1">
                              {products.length > 0 ? (
                                products.map((product) => (
                                  <div
                                    key={product.product_id}
                                    className="flex items-center justify-between px-3 py-2 hover:bg-blue-50 cursor-pointer group transition-colors"
                                    onClick={() => {
                                      setNewProject({ ...newProject, product: product.product_id });
                                      setShowProductDropdown(false);
                                    }}
                                  >
                                    <span className={`text-xs ${product.product_id === newProject.product ? "font-bold text-[#0056D2]" : "text-gray-700"}`}>
                                      {product.product_name}
                                    </span>

                                    {/* RESTORED EDIT BUTTON */}
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation(); // Prevents selection of product when clicking edit
                                        handleEditProductClick(product.product_id);
                                      }}
                                      className="p-1.5 rounded-lg hover:bg-white text-gray-400 hover:text-[#0056D2] hover:shadow-sm transition-all duration-200 opacity-0 group-hover:opacity-100"
                                      title="Edit Product"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))
                              ) : (
                                <div className="px-4 py-3 text-xs text-gray-500 italic">No products found</div>
                              )}
                            </div>
                            {/* Overlay to close on outside click */}
                            <div className="fixed inset-0 z-20" onClick={() => setShowProductDropdown(false)} />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Enhanced Campaign Setup */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900">
                      Campaign Configuration
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Campaign Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        disabled={!!campaignSummary}
                        value={newProject.campaign_name}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            campaign_name: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                        placeholder="Enter your campaign name"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            disabled={
                              !!campaignSummary ||
                              !limitations.allowed_features.seasonal_campaign
                            }
                            checked={newProject.seasonal_campaign || false}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                seasonal_campaign: e.target.checked,
                                season_name: e.target.checked
                                  ? newProject.season_name || ""
                                  : "",
                              })
                            }
                            className="w-3 h-3 text-[#0056D2] rounded-md border-gray-300 focus:ring-[#0056D2]"
                          />
                          <span className="text-xs font-bold text-gray-800">
                            Seasonal Campaign
                          </span>
                        </label>
                        {limitations.allowed_features.seasonal_campaign ===
                          false && (
                            <p className="text-xs text-red-500 mt-1">
                              Upgrade plan to enable seasonal campaigns
                            </p>
                          )}
                        {newProject.seasonal_campaign && (
                          <input
                            type="text"
                            disabled={!!campaignSummary}
                            value={newProject.season_name || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                season_name: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg mt-2 focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white transition-all duration-200"
                            placeholder="Season name (e.g., Holiday 2024)"
                          />
                        )}
                      </div>

                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            disabled={!!campaignSummary}
                            checked={newProject.target_campaign || false}
                            onChange={(e) => {
                              if (!e.target.checked) {
                                setShowResults(false);
                              }
                              setNewProject({
                                ...newProject,
                                target_campaign: e.target.checked,
                                target_companies: e.target.checked
                                  ? newProject.target_companies || []
                                  : [],
                                company_input: "",
                                showResults: false,
                              });
                            }}
                            className="w-3 h-3 text-[#0056D2] rounded-md border-gray-300 focus:ring-[#0056D2]"
                          />
                          <span className="text-xs font-bold text-gray-800">
                            Target Specific Companies
                          </span>
                        </label>
                        {newProject.target_campaign && (
                          <div className="mt-2">
                            <div className="flex space-x-2 relative">
                              <input
                                type="text"
                                value={newProject.company_input || ""}
                                disabled={
                                  limitations.limits.target_companies ===
                                  newProject.target_companies.length
                                }
                                onChange={(e) =>
                                  setNewProject({
                                    ...newProject,
                                    company_input: e.target.value,
                                  })
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleCompanySearch();
                                  }
                                }}
                                onBlur={() => {
                                  if (!newProject.company_input?.trim()) {
                                    setShowResults(false);
                                  }
                                  // setTimeout(() => setShowResults(false), 200);
                                }}
                                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white transition-all duration-200"
                                placeholder="Enter company name"
                              />
                              <button
                                type="button"
                                onClick={handleCompanySearch}
                                className="px-3 py-2 bg-gradient-to-r from-[#0056D2] to-blue-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                              >
                                <Search className="w-3 h-3" />
                              </button>
                              {showResults && searchResults.length > 0 ? (
                                <div className="absolute mt-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                                  {loadingCompanies ? (
                                    <div className="p-2 text-xs text-gray-500">
                                      Loading...
                                    </div>
                                  ) : (
                                    searchResults.map((org, idx) => (
                                      <div
                                        key={org.id || idx}
                                        onClick={() => handleSelectCompany(org)}
                                        className="flex items-center space-x-3 px-3 py-2 cursor-pointer hover:bg-gray-100"
                                      >
                                        {/* Logo */}
                                        {org.logo_url && (
                                          <img
                                            src={org.logo_url}
                                            alt={org.name}
                                            className="w-8 h-8 rounded-full object-cover"
                                          />
                                        )}
                                        {/* Name & Website */}
                                        <div className="flex flex-col">
                                          <span className="font-medium text-gray-800 text-sm">
                                            {org.name}
                                          </span>
                                          {org.website_url && (
                                            <span className="text-[11px] text-blue-600">
                                              {org.website_url}
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    ))
                                  )}
                                </div>
                              ) : showResults && searchResults.length == 0 ? (
                                <div className="absolute mt-10 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                                  <div className="p-2 text-xs text-gray-500">
                                    Company not found
                                  </div>
                                </div>
                              ) : null}
                            </div>
                            {newProject.target_companies?.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2 mb-2">
                                {newProject.target_companies.map(
                                  (company, index) => (
                                    <span
                                      key={company.id || index}
                                      className="bg-gradient-to-r from-[#0056D2] to-blue-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                    >
                                      <span>{company.name}</span>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const updatedCompanies =
                                            newProject.target_companies.filter(
                                              (_, i) => i !== index
                                            );
                                          setNewProject({
                                            ...newProject,
                                            target_companies: updatedCompanies,
                                          });
                                        }}
                                        className="text-white hover:text-gray-200 transition-colors"
                                      >
                                        <X className="w-3 h-3" />
                                      </button>
                                    </span>
                                  )
                                )}
                              </div>
                            )}
                            {limitations.limits.target_companies ===
                              newProject.target_companies.length && (
                                <div className="mt-2 text-xs text-red-500">
                                  Upgrade plan to add more target companies.
                                </div>
                              )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Campaign Start Date{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          disabled={!!campaignSummary}
                          value={newProject.start_date}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              start_date: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Campaign End Date{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          disabled={!!campaignSummary || !newProject.start_date}
                          value={
                            newProject.end_date
                              ? new Date(newProject.end_date)
                                .toISOString()
                                .split("T")[0]
                              : ""
                          }
                          min={
                            newProject.start_date
                              ? new Date(newProject.start_date)
                                .toISOString()
                                .split("T")[0]
                              : new Date().toISOString().split("T")[0]
                          }
                          max={
                            limitations?.limits?.plan_end_date ??
                            new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
                              .toISOString()
                              .split("T")[0]
                          }
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              end_date: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-4 border border-red-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-red-500 to-red-800 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900">
                      Market Strategy Report
                    </h3>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <label className="text-xs font-bold text-gray-800">
                          Research Type:
                        </label>

                        <div className="text-xs">
                          <span
                            className={`font-bold transition-colors duration-300 ${!newProject.market_strategy_detailed
                              ? "text-green-600"
                              : "text-gray-500"
                              }`}
                          >
                            General
                          </span>
                        </div>

                        {/* Toggle Switch */}
                        <div className="relative">
                          <div
                            className={`w-20 h-8 rounded-full cursor-pointer transition-all duration-300 ${newProject.market_strategy_detailed
                              ? "bg-gradient-to-r from-orange-500 to-red-500"
                              : "bg-gradient-to-r from-green-500 to-emerald-500"
                              }`}
                            onClick={() => {
                              limitations.allowed_features
                                .market_strategy_detailed === false
                                ? null
                                : setNewProject({
                                  ...newProject,
                                  market_strategy_detailed:
                                    !newProject.market_strategy_detailed,
                                });
                            }}
                          >
                            <div
                              className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${newProject.market_strategy_detailed
                                ? "translate-x-12"
                                : "translate-x-1"
                                }`}
                            >
                              <div className="w-full h-full flex items-center justify-center">
                                {newProject.market_strategy_detailed ? (
                                  <BarChart3 className="w-3 h-3 text-orange-600" />
                                ) : (
                                  <Zap className="w-3 h-3 text-green-600" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="text-xs">
                          <span
                            className={`font-bold transition-colors duration-300 ${newProject.market_strategy_detailed
                              ? "text-orange-600"
                              : "text-gray-500"
                              }`}
                          >
                            Detailed
                          </span>
                        </div>
                      </div>

                      {/* Time Indicator */}
                      <div
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${newProject.market_strategy_detailed
                          ? "bg-gradient-to-r from-orange-100 to-red-100 border border-orange-200"
                          : "bg-gradient-to-r from-green-100 to-emerald-100 border border-green-200"
                          }`}
                      >
                        {newProject.market_strategy_detailed ? (
                          <Clock9
                            className={`w-4 h-4 transition-colors duration-300 text-orange-600`}
                          />
                        ) : (
                          <Clock1
                            className={`w-4 h-4 transition-colors duration-300 text-green-600`}
                          />
                        )}
                        <div className="text-xs">
                          <span
                            className={`font-bold transition-colors duration-300 ${newProject.market_strategy_detailed
                              ? "text-orange-700"
                              : "text-green-700"
                              }`}
                          >
                            ~{newProject.market_strategy_detailed ? "45" : "5"}{" "}
                            mins
                          </span>
                          <div
                            className={`text-xs transition-colors duration-300 ${newProject.market_strategy_detailed
                              ? "text-orange-600"
                              : "text-green-600"
                              }`}
                          >
                            Processing time
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Report Description */}
                    <div className="mt-4 p-3 rounded-lg bg-gray-50 border border-gray-200">
                      <div
                        className={`text-xs transition-all duration-300 ${newProject.market_strategy_detailed
                          ? "text-gray-700"
                          : "text-gray-700"
                          }`}
                      >
                        <div className="font-semibold mb-1">
                          {newProject.market_strategy_detailed
                            ? "Detailed Report Includes:"
                            : "General Report Includes:"}
                        </div>
                        <div className="space-y-1">
                          {newProject.market_strategy_detailed ? (
                            <>
                              <div>
                                • Comprehensive market analysis with competitor
                                insights
                              </div>
                              <div>
                                • In-depth audience segmentation and personas
                              </div>
                              <div>
                                • Advanced ROI projections and budget
                                optimization
                              </div>
                              <div>
                                • Detailed channel strategy and content
                                recommendations
                              </div>
                              <div>
                                • Risk assessment and mitigation strategies
                              </div>
                            </>
                          ) : (
                            <>
                              <div>
                                • Basic market overview and key opportunities
                              </div>
                              <div>
                                • Primary target audience identification
                              </div>
                              <div>• Essential budget recommendations</div>
                              <div>• Core channel suggestions</div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {limitations.allowed_features.market_strategy_detailed ===
                      false && (
                        <p className="text-xs text-red-500 mt-2">
                          Upgrade plan to enable detailed market strategy reports
                        </p>
                      )}
                  </div>
                </div>

                {/* Section 3: Enhanced Lead Configuration */}
                <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-4 border border-purple-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-violet-600 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold">4</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900">
                      Lead Generation Setup
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-4">
                      <label className="flex items-center space-x-2 cursor-pointer bg-white rounded-xl p-2 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
                        <input
                          type="checkbox"
                          disabled={
                            !!campaignSummary ||
                            !limitations.allowed_features.use_existing_leads
                          }
                          checked={newProject.use_existing_leads || false}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              use_existing_leads: e.target.checked,
                            })
                          }
                          className="w-3 h-3 text-[#0056D2] rounded-md border-gray-300 focus:ring-[#0056D2]"
                        />
                        <span className="text-xs font-bold text-gray-800">
                          Use Existing Leads
                        </span>
                        {!limitations.allowed_features.use_existing_leads && (
                          <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-lg">
                            (Upgrade plan to use){" "}
                          </span>
                        )}
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer bg-white rounded-xl p-2 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
                        <input
                          type="checkbox"
                          disabled={
                            !!campaignSummary ||
                            !limitations.allowed_features.use_email
                          }
                          checked={newProject.use_email || false}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              use_email: e.target.checked,
                            })
                          }
                          className="w-3 h-3 text-[#0056D2] rounded-md border-gray-300 focus:ring-[#0056D2]"
                        />
                        <span className="text-xs font-bold text-gray-800">
                          Include Email
                        </span>
                        {!limitations.allowed_features.use_email && (
                          <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-lg">
                            (Upgrade plan to use){" "}
                          </span>
                        )}
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer bg-white rounded-xl p-2 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
                        <input
                          type="checkbox"
                          disabled={
                            true || !limitations.allowed_features.use_phone
                          }
                          checked={newProject.use_phone || false}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              use_phone: e.target.checked,
                            })
                          }
                          className="w-3 h-3 text-[#0056D2] rounded-md border-gray-300 focus:ring-[#0056D2]"
                        />
                        <span className="text-xs font-bold text-gray-800">
                          Include Phone
                        </span>
                        {/* <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-lg">(+Credits)</span> */}
                        {!limitations.allowed_features.use_phone && (
                          <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-1 rounded-lg">
                            (Available Soon)
                          </span>
                        )}
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Target Leads Count{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          disabled={!!campaignSummary}
                          value={newProject.leads_count || ""}
                          onChange={(e) => {
                            let value = parseInt(e.target.value) || 0;
                            if (value > limitations.limits.leads_count)
                              value = limitations.limits.leads_count; // enforce max
                            if (value < 0) value = 0; // enforce min
                            setNewProject({
                              ...newProject,
                              leads_count: value,
                            });
                          }}
                          min="0"
                          max={limitations.limits.leads_count || 100}
                          className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                          placeholder="Number of leads to generate"
                        />
                        {limitations.limits.leads_count ===
                          newProject.leads_count && (
                            <p className="text-xs text-red-500 mt-1">
                              Upgrade plan to increase lead limit.
                            </p>
                          )}
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-800 mb-2">

                          Sender Email{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <select
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              sender_email: e.target.value,
                            })
                          }
                          value={newProject.sender_email}
                          disabled={!!campaignSummary}
                          className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                        >
                          <option value="">Select sender email</option>
                          {senderEmailOptions.map((email, index) => (
                            <option key={index} value={email.uuid}>
                              {email.email}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Campaign Notes
                      </label>
                      <textarea
                        value={newProject.additionalInfo}
                        disabled={!!campaignSummary}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            additionalInfo: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Add any specific instructions or notes for this campaign..."
                      />
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-4 border border-teal-100">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-6 h-6 bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold">5</span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900">
                      Campaign Targeting Setup
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Target Locations */}
                      {/* <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Target Locations
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={!!campaignSummary || (limitations.limits.target_location === newProject.target_location.length)}
                            value={newProject.location_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                location_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const locationName =
                                  newProject.location_input?.trim();
                                if (
                                  locationName &&
                                  !newProject.target_location?.includes(
                                    locationName
                                  )
                                ) {
                                  addItemToArray(
                                    "target_location",
                                    "location_input",
                                    locationName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs border disabled:cursor-not-allowed border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter location name"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const locationName =
                                newProject.location_input?.trim();
                              if (
                                locationName &&
                                !newProject.target_location?.includes(
                                  locationName
                                )
                              ) {
                                addItemToArray(
                                  "target_location",
                                  "location_input",
                                  locationName
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        {newProject.target_location &&
                          newProject.target_location.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_location.map(
                                (location, index) => (
                                  <span
                                    key={index}
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{location}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_location",
                                          location
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_location === newProject.target_location.length && (
                          <div className="mt-2 text-xs text-red-500">
                            Upgrade to add more target locations.
                          </div>)}
                      </div> */}

                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Target Locations
                        </label>

                        <div className="flex space-x-2 relative">
                          {" "}
                          {/* Added relative for the dropdown */}
                          <input
                            type="text"
                            disabled={
                              !!campaignSummary ||
                              limitations.limits.target_location ===
                              newProject.target_location.length
                            }
                            value={newProject.location_input || ""}
                            onChange={(e) => {
                              setNewProject({
                                ...newProject,
                                location_input: e.target.value,
                              });
                              debouncedLocationSearch(e.target.value);
                            }}
                            onFocus={() => {
                              if (newProject.location_input?.length >= 2) {
                                setShowLocationResults(true);
                              }
                            }}
                            onBlur={() => {
                              setTimeout(
                                () => setShowLocationResults(false),
                                200
                              );
                            }}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const locationName = newProject.location_input?.trim();
                                if (
                                  locationName &&
                                  !newProject.target_location?.includes(
                                    locationName
                                  )
                                ) {
                                  addItemToArray(
                                    "target_location",
                                    "location_input",
                                    locationName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs border disabled:cursor-not-allowed border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter location name"
                          />
                          {/* The Add button is now less critical but kept for manual entry fallback */}
                          {/* <button
            type="button"
            onClick={() => {
                const locationName = newProject.location_input?.trim();
                if (
                    locationName &&
                    !newProject.target_location?.includes(locationName)
                ) {
                    addItemToArray(
                        "target_location",
                        "location_input",
                        locationName
                    );
                }
            }}
            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
        >
            <Plus className="w-3 h-3" />
        </button> */}
                          {/* Dynamic Search Results Dropdown */}
                          {showLocationResults &&
                            (locationSearchResults.length > 0 ||
                              loadingLocations) && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                                {loadingLocations ? (
                                  <div className="p-3 text-xs text-gray-500 flex items-center space-x-2">
                                    <div className="w-3 h-3 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                                    <span>Searching...</span>
                                  </div>
                                ) : (
                                  locationSearchResults.map((location, idx) => (
                                    <div
                                      key={location.id || idx}
                                      // Use onMouseDown to prevent onBlur from firing first
                                      onMouseDown={() =>
                                        handleSelectTag(
                                          location,
                                          "target_location", // <-- Field name
                                          setLocationSearchResults,
                                          setShowLocationResults
                                        )
                                      }
                                      className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-xs text-gray-700 text-left"
                                    >
                                      {location.display_name}
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          {showLocationResults &&
                            !loadingLocations &&
                            locationSearchResults.length === 0 &&
                            newProject.location_input.length >= 2 && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                <div className="p-3 text-xs text-gray-500">
                                  No locations found. Press '+' to add manually.
                                </div>
                              </div>
                            )}
                        </div>

                        {newProject.target_location &&
                          newProject.target_location.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_location.map(
                                (location, index) => (
                                  <span
                                    key={index}
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{location}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_location",
                                          location
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_location ===
                          newProject.target_location.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade to add more target locations.
                            </div>
                          )}
                      </div>

                      {/* Target Industries */}
                      {/* <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Target Industries
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={!!campaignSummary || (limitations.limits.target_industries === newProject.target_industries.length)}
                            value={newProject.industry_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                industry_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const industryName =
                                  newProject.industry_input?.trim();
                                if (
                                  industryName &&
                                  !newProject.target_industries?.includes(
                                    industryName
                                  )
                                ) {
                                  addItemToArray(
                                    "target_industries",
                                    "industry_input",
                                    industryName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs border disabled:cursor-not-allowed border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter industry name"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const industryName =
                                newProject.industry_input?.trim();
                              if (
                                industryName &&
                                !newProject.target_industries?.includes(
                                  industryName
                                )
                              ) {
                                addItemToArray(
                                  "target_industries",
                                  "industry_input",
                                  industryName
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        {newProject.target_industries &&
                          newProject.target_industries.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_industries.map(
                                (industry, index) => (
                                  <span
                                    key={index}
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{industry}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_industries",
                                          industry
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_industries === newProject.target_industries.length && (
                          <div className="mt-2 text-xs text-red-500">
                            Upgrade to add more target industries.

                          </div>)}
                      </div> */}

                      {/* Target Industries */}
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Target Industries
                        </label>

                        <div className="flex space-x-2 relative">
                          <input
                            type="text"
                            disabled={
                              !!campaignSummary ||
                              limitations.limits.target_industries ===
                              newProject.target_industries.length
                            }
                            value={newProject.industry_input || ""}
                            onChange={(e) => {
                              setNewProject({
                                ...newProject,
                                industry_input: e.target.value,
                              });
                              debouncedIndustrySearch(e.target.value); // Trigger debounced search
                              setShowIndustryResults(true); // Always show results on change
                            }}
                            onFocus={() => {
                              if (newProject.industry_input?.length >= 2) {
                                setShowIndustryResults(true);
                              }
                            }}
                            onBlur={() => {
                              // Delay hiding to allow click event on the results
                              setTimeout(
                                () => setShowIndustryResults(false),
                                200
                              );
                            }}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                // const industryName =
                                //   newProject.industry_input?.trim();
                                // if (industryName) {
                                //   addItemToArray(
                                //     "target_industries",
                                //     "industry_input",
                                //     industryName
                                //   );
                                //   setShowIndustryResults(false);
                                // }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs border disabled:cursor-not-allowed border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter industry name"
                          />
                          {/* Search/Add Button */}
                          {/* <button
            type="button"
            onClick={() => {
                const industryName = newProject.industry_input?.trim();
                if (industryName) {
                    addItemToArray("target_industries", "industry_input", industryName);
                }
            }}
            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
        >
            <Plus className="w-3 h-3" />
        </button> */}

                          {/* Dynamic Search Results Dropdown */}
                          {showIndustryResults &&
                            (industrySearchResults.length > 0 ||
                              loadingIndustries) && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                                {loadingIndustries ? (
                                  <div className="p-3 text-xs text-gray-500 flex items-center space-x-2">
                                    <div className="w-3 h-3 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                                    <span>Searching...</span>
                                  </div>
                                ) : (
                                  industrySearchResults.map((tag, idx) => (
                                    <div
                                      key={tag.id || idx}
                                      onMouseDown={() =>
                                        handleSelectTag(
                                          tag,
                                          "target_industries",
                                          setIndustrySearchResults,
                                          setShowIndustryResults
                                        )
                                      }
                                      className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-xs text-gray-700 text-left"
                                    >
                                      {tag.display_name}
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          {showIndustryResults &&
                            !loadingIndustries &&
                            industrySearchResults.length === 0 &&
                            newProject.industry_input.length >= 2 && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                <div className="p-3 text-xs text-gray-500">
                                  No industries found. Press '+' to add
                                  manually.
                                </div>
                              </div>
                            )}
                        </div>

                        {/* Display selected tags (Industries) */}
                        {/* Display selected tags (Industries) */}
                        {newProject.target_industries &&
                          newProject.target_industries.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_industries.map(
                                (industryObj, index) => ( // <-- Renamed to industryObj
                                  <span
                                    key={industryObj.id || index} // <-- Use ID for key if available
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{industryObj.name}</span> {/* <-- Access .name property */}
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_industries",
                                          industryObj.name // <-- Pass the name for removal
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_industries ===
                          newProject.target_industries.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade to add more target industries.
                            </div>
                          )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Business Type - Multi-selector */}
                      {/* <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Business Type
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={!!campaignSummary || (limitations.limits.business_type === newProject.business_type.length)}
                            value={newProject.business_type_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                business_type_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const businessTypeName =
                                  newProject.business_type_input?.trim();
                                if (
                                  businessTypeName &&
                                  !newProject.business_type?.includes(
                                    businessTypeName
                                  )
                                ) {
                                  addItemToArray(
                                    "business_type",
                                    "business_type_input",
                                    businessTypeName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter business type (e.g., B2B, B2C)"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const businessTypeName =
                                newProject.business_type_input?.trim();
                              if (
                                businessTypeName &&
                                !newProject.business_type?.includes(
                                  businessTypeName
                                )
                              ) {
                                addItemToArray(
                                  "business_type",
                                  "business_type_input",
                                  businessTypeName
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        {newProject.business_type &&
                          newProject.business_type.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.business_type.map((type, index) => (
                                <span
                                  key={index}
                                  className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                >
                                  <span>{type}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeItemFromArray("business_type", type)
                                    }
                                    className="text-white hover:text-gray-200 transition-colors"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        {limitations.limits.business_type === newProject.business_type.length && (
                          <div className="mt-2 text-xs text-red-500">
                            Upgrade to add more business types.
                          </div>
                        )}
                      </div> */}







                      {/* Business Type - Dropdown with Checkboxes */}
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm relative">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Business Type
                        </label>

                        {/* Dropdown Toggle Input */}
                        <div
                          className="relative"
                          onBlur={() =>
                            setTimeout(
                              () => setShowBusinessTypeDropdown(false),
                              200
                            )
                          }
                        >
                          <div
                            onClick={() =>
                              setShowBusinessTypeDropdown((prev) => !prev)
                            }
                            onFocus={() => setShowBusinessTypeDropdown(true)}
                            disabled={!!campaignSummary}
                            className={`w-full px-3 py-2 text-xs border cursor-pointer ${!!campaignSummary
                              ? "bg-gray-50 text-gray-500"
                              : "bg-white text-gray-700"
                              } border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 transition-all duration-200 flex justify-between items-center`}
                          >
                            {newProject.business_type?.length > 0 ? (
                              `Selected (${newProject.business_type.length})`
                            ) : (
                              <span className="text-gray-400">
                                Select business types
                              </span>
                            )}
                            {showBusinessTypeDropdown ? (
                              <ChevronUp className="w-3 h-3 text-gray-500" />
                            ) : (
                              <ChevronDown className="w-3 h-3 text-gray-500" />
                            )}
                          </div>

                          {/* Dropdown Content */}
                          {showBusinessTypeDropdown && (
                            <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                              {/* Select All Button */}
                              <div className="sticky top-0 bg-white border-b border-gray-200 p-2">
                                <button
                                  type="button"
                                  onMouseDown={(e) => {
                                    e.preventDefault();
                                    // Select all business types (up to the limit)
                                    const maxSelectable = Math.min(
                                      businessTypeOptions.length,
                                      limitations.limits.business_type
                                    );
                                    const typesToSelect = businessTypeOptions
                                      .slice(0, maxSelectable)
                                      .map(type => type.toLowerCase());

                                    setNewProject(prev => ({
                                      ...prev,
                                      business_type: typesToSelect
                                    }));
                                  }}
                                  disabled={!!campaignSummary}
                                  className="w-full px-3 py-2 text-xs font-medium text-teal-600 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  Select All
                                </button>
                              </div>

                              {/* Options List */}
                              <div className="p-2">
                                {businessTypeOptions.map((type) => {
                                  const lowerCaseType = type.toLowerCase();
                                  const isSelected =
                                    newProject.business_type?.includes(lowerCaseType);
                                  const isLimitReached =
                                    newProject.business_type.length >=
                                    limitations.limits.business_type &&
                                    !isSelected;

                                  return (
                                    <div
                                      key={type}
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleSelectBusinessType(type);
                                      }}
                                      className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs transition-all duration-100 
                      ${isLimitReached
                                          ? "text-gray-400 cursor-not-allowed"
                                          : "hover:bg-gray-100 text-gray-700"
                                        }
                    `}
                                    >
                                      <input
                                        type="checkbox"
                                        readOnly
                                        checked={isSelected}
                                        disabled={
                                          !!campaignSummary || isLimitReached
                                        }
                                        className={`w-4 h-4 rounded border-gray-300 focus:ring-teal-500 ${isSelected
                                          ? "text-teal-600"
                                          : "text-gray-300"
                                          }`}
                                      />
                                      <span
                                        className={
                                          isLimitReached ? "" : "font-medium"
                                        }
                                      >
                                        {type.toUpperCase()}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Display selected tags */}
                        {newProject.business_type &&
                          newProject.business_type.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.business_type.map((type, index) => (
                                <span
                                  key={index}
                                  className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                >
                                  <span>{type.toUpperCase()}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeItemFromArray("business_type", type)
                                    }
                                    className="text-white hover:text-gray-200 transition-colors"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        {limitations.limits.business_type ===
                          newProject.business_type.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade to add more business types.
                            </div>
                          )}
                      </div>


                      {/* Campaign Offers */}
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Campaign Offers
                        </label>
                        <textarea
                          value={newProject.campaign_offers}
                          disabled={!!campaignSummary}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              campaign_offers: e.target.value,
                            })
                          }
                          rows={3}
                          className="w-full px-3 py-2 disabled:cursor-not-allowed text-xs border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white shadow-sm resize-none transition-all duration-200"
                          placeholder="Describe the offers, promotions, or value propositions for this campaign..."
                        />
                      </div>
                    </div>

                    {/* Target Segments and Sub-Segments */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Target Segment */}
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          Target Segment
                          <div className="relative group">
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 text-[10px] cursor-pointer">
                              i
                            </span>
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden group-hover:block bg-gray-100 text-black text-xs rounded-md px-3 py-2 w-72 shadow-lg z-10">
                              <p className="mb-1">Target Segment Input</p>
                              <p>
                                Specify the broad customer group or market you
                                aim to focus on.
                              </p>
                              <p className="mt-1 text-gray-500">
                                Examples: Retail businesses, Healthcare
                                providers, Tech startups, Educational
                                institutions
                              </p>
                            </div>
                          </div>
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={
                              !!campaignSummary ||
                              limitations.limits.target_segment ===
                              newProject.target_segment.length
                            }
                            value={newProject.segment_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                segment_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const segmentName =
                                  newProject.segment_input?.trim();
                                if (
                                  segmentName &&
                                  !newProject.target_segment?.includes(
                                    segmentName
                                  )
                                ) {
                                  addItemToArray(
                                    "target_segment",
                                    "segment_input",
                                    segmentName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter segment name"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const segmentName =
                                newProject.segment_input?.trim();
                              if (
                                segmentName &&
                                !newProject.target_segment?.includes(
                                  segmentName
                                )
                              ) {
                                addItemToArray(
                                  "target_segment",
                                  "segment_input",
                                  segmentName
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {newProject.target_segment &&
                          newProject.target_segment.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_segment.map(
                                (segment, index) => (
                                  <span
                                    key={index}
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{segment}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_segment",
                                          segment
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_segment ===
                          newProject.target_segment.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade to add more target segments.
                            </div>
                          )}
                      </div>

                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          Target Sub-Segment
                          <div className="relative group">
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 text-[10px] cursor-pointer">
                              i
                            </span>
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden group-hover:block bg-gray-100 text-black text-xs rounded-md px-3 py-2 w-72 shadow-lg z-10">
                              <p className="mb-1">Sub-Segment Input</p>
                              <p>
                                Define the narrower niche within the target
                                segment for detailed insights.
                              </p>
                              <p className="mt-1 text-gray-500">
                                Examples: Online retailers, Private hospitals,
                                FinTech startups, EdTech platforms
                              </p>
                            </div>
                          </div>
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={
                              !!campaignSummary ||
                              limitations.limits.target_sub_segment ===
                              newProject.target_sub_segment.length
                            }
                            value={newProject.sub_segment_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                sub_segment_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const subSegmentName =
                                  newProject.sub_segment_input?.trim();
                                if (
                                  subSegmentName &&
                                  !newProject.target_sub_segment?.includes(
                                    subSegmentName
                                  )
                                ) {
                                  addItemToArray(
                                    "target_sub_segment",
                                    "sub_segment_input",
                                    subSegmentName
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter sub-segment name"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const subSegmentName =
                                newProject.sub_segment_input?.trim();
                              if (
                                subSegmentName &&
                                !newProject.target_sub_segment?.includes(
                                  subSegmentName
                                )
                              ) {
                                addItemToArray(
                                  "target_sub_segment",
                                  "sub_segment_input",
                                  subSegmentName
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {newProject.target_sub_segment &&
                          newProject.target_sub_segment.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.target_sub_segment.map(
                                (subSegment, index) => (
                                  <span
                                    key={index}
                                    className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                  >
                                    <span>{subSegment}</span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        removeItemFromArray(
                                          "target_sub_segment",
                                          subSegment
                                        )
                                      }
                                      className="text-white hover:text-gray-200 transition-colors"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </span>
                                )
                              )}
                            </div>
                          )}
                        {limitations.limits.target_sub_segment ===
                          newProject.target_sub_segment.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade to add more target sub-segments.
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          Job Titles
                          <div className="relative group">
                            <span className="w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 text-[10px] cursor-pointer">
                              i
                            </span>
                            <div className="absolute left-5 top-1/2 -translate-y-1/2 hidden group-hover:block bg-gray-100 text-black text-xs rounded-md px-3 py-2 w-72 shadow-lg z-10">
                              <p className="mb-1">Job Titles Input</p>
                              <p>
                                Specify the key job titles or designations you
                                want to target in your campaign.
                              </p>

                              <p className="mt-1 text-gray-500">
                                Examples: Marketing Manager, HR Head, IT
                                Director, Product Owner
                              </p>
                              <p className="text-[8px] text-gray-500 opacity-60">
                                <span className="text-red-500 font-bold">
                                  *
                                </span>
                                Make sure job titles exactly matches the
                                expected prospect.
                              </p>
                            </div>
                          </div>
                        </label>

                        <div className="flex space-x-2">
                          <input
                            type="text"
                            disabled={!!campaignSummary || (limitations.limits.job_titles === newProject.job_titles?.length)}
                            value={newProject.job_title_input || ""}
                            onChange={(e) =>
                              setNewProject({
                                ...newProject,
                                job_title_input: e.target.value,
                              })
                            }
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                const jobTitle =
                                  newProject.job_title_input?.trim();
                                if (
                                  jobTitle &&
                                  !newProject.job_titles?.includes(jobTitle)
                                ) {
                                  addItemToArray(
                                    "job_titles",
                                    "job_title_input",
                                    jobTitle
                                  );
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter job title (e.g., Marketing Manager)"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const jobTitle =
                                newProject.job_title_input?.trim();
                              if (
                                jobTitle &&
                                !newProject.job_titles?.includes(jobTitle)
                              ) {
                                addItemToArray(
                                  "job_titles",
                                  "job_title_input",
                                  jobTitle
                                );
                              }
                            }}
                            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {newProject.job_titles &&
                          newProject.job_titles?.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.job_titles.map((title, index) => (
                                <span
                                  key={index}
                                  className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                >
                                  <span>{title}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeItemFromArray("job_titles", title)
                                    }
                                    className="text-white hover:text-gray-200 transition-colors"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        {limitations.limits.job_titles === newProject.job_titles?.length && (
                          <div className="mt-2 text-xs text-red-500">
                            Upgrade plan to add more job titles.
                          </div>)}
                      </div> */}

                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2 flex items-center gap-1">
                          Job Titles
                        </label>

                        <div className="flex space-x-2 relative">
                          <input
                            type="text"
                            disabled={
                              !!campaignSummary ||
                              limitations.limits.job_titles ===
                              newProject.job_titles?.length
                            }
                            value={newProject.job_title_input || ""}
                            onChange={(e) => {
                              setNewProject({
                                ...newProject,
                                job_title_input: e.target.value,
                              });
                              debouncedJobTitleSearch(e.target.value); // Trigger debounced search
                              setShowJobTitleResults(true);
                            }}
                            onFocus={() => {
                              if (newProject.job_title_input?.length >= 2) {
                                setShowJobTitleResults(true);
                              }
                            }}
                            onBlur={() => {
                              // Delay hiding to allow click event on the results
                              setTimeout(
                                () => setShowJobTitleResults(false),
                                200
                              );
                            }}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                // Fallback to manual entry
                                const jobTitle =
                                  newProject.job_title_input?.trim();
                                if (jobTitle) {
                                  addItemToArray(
                                    "job_titles",
                                    "job_title_input",
                                    jobTitle
                                  );
                                  setShowJobTitleResults(false);
                                }
                              }
                            }}
                            className="flex-1 px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white transition-all duration-200"
                            placeholder="Enter job title (e.g., Marketing Manager)"
                          />
                          {/* Search/Add Button */}
                          {/* <button
            type="button"
            onClick={() => {
                const jobTitle = newProject.job_title_input?.trim();
                if (jobTitle) {
                    addItemToArray("job_titles", "job_title_input", jobTitle);
                }
            }}
            className="px-3 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-md transition-all duration-200"
        >
            <Plus className="w-3 h-3" />
        </button> */}

                          {/* Dynamic Search Results Dropdown */}
                          {showJobTitleResults &&
                            (jobTitleSearchResults.length > 0 ||
                              loadingJobTitles) && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                                {loadingJobTitles ? (
                                  <div className="p-3 text-xs text-gray-500 flex items-center space-x-2">
                                    <div className="w-3 h-3 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                                    <span>Searching...</span>
                                  </div>
                                ) : (
                                  jobTitleSearchResults.map((tag, idx) => (
                                    <div
                                      key={tag.id || idx}
                                      onMouseDown={() =>
                                        handleSelectTag(
                                          tag,
                                          "job_titles",
                                          setJobTitleSearchResults,
                                          setShowJobTitleResults
                                        )
                                      }
                                      className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-xs text-gray-700 text-left"
                                    >
                                      {tag.display_name}
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          {showJobTitleResults &&
                            !loadingJobTitles &&
                            jobTitleSearchResults.length === 0 &&
                            newProject.job_title_input?.length >= 2 && (
                              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                                <div className="p-3 text-xs text-gray-500">
                                  No job titles found. Press '+' to add
                                  manually.
                                </div>
                              </div>
                            )}
                        </div>

                        {/* Display selected tags (Job Titles) */}
                        {newProject.job_titles &&
                          newProject.job_titles?.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2 mb-2">
                              {newProject.job_titles.map((title, index) => (
                                <span
                                  key={index}
                                  className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1"
                                >
                                  <span>{title}</span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeItemFromArray("job_titles", title)
                                    }
                                    className="text-white hover:text-gray-200 transition-colors"
                                  >
                                    <X className="w-3 h-3" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        {limitations.limits.job_titles ===
                          newProject.job_titles?.length && (
                            <div className="mt-2 text-xs text-red-500">
                              Upgrade plan to add more job titles.
                            </div>
                          )}
                      </div>

                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <label className="block text-xs font-bold text-gray-800 mb-2">
                          Company Size
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {[
                            "1–10",
                            "11–20",
                            "21–50",
                            "51–100",
                            "101–200",
                            "201–500",
                            "500+",
                          ].map((label) => {
                            const value =
                              label === "500+"
                                ? "500"
                                : label.replace("–", ",");

                            const isSelected =
                              newProject.company_size?.includes(value);

                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  const updated = isSelected
                                    ? newProject.company_size.filter(
                                      (s) => s !== value
                                    )
                                    : [
                                      ...(newProject.company_size || []),
                                      value,
                                    ];

                                  setNewProject({
                                    ...newProject,
                                    company_size: updated,
                                  });
                                }}
                                className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 ${isSelected
                                  ? "bg-teal-600 text-white border-teal-600"
                                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
                                  }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Campaign Goals
                      </label>
                      <textarea
                        value={newProject.campaign_goals}
                        disabled={
                          !!campaignSummary ||
                          !limitations.allowed_features.campaign_goals
                        }
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            campaign_goals: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs disabled:cursor-not-allowed border border-gray-200 rounded-lg focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Describe the goals for the campaign..."
                      />
                      {!limitations.allowed_features.campaign_goals && (
                        <div className="mt-2 text-xs text-red-500">
                          Upgrade your plan to enable Campaign Goals.
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {(loading || campaignSummary) && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-100 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                          {loading ? (
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <Eye className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <h3 className="text-xs font-bold text-gray-900">
                          {loading ? "Generating Summary" : "Campaign Summary"}
                        </h3>
                      </div>
                      {!loading && campaignSummary && (
                        <button
                          type="button"
                          onClick={() => {
                            setCampaignSummary(null);
                            setSummaryId(null);
                            setNewProject((prev) => ({
                              ...prev,
                              research_acknowledged: false,
                            }));
                          }}
                          disabled={newProject.research_acknowledged}
                          className={`px-3 py-1 text-xs font-bold border rounded-lg transition-all duration-200 ${newProject.research_acknowledged
                            ? "text-gray-400 border-gray-200 bg-gray-50 cursor-not-allowed"
                            : "text-blue-600 border-blue-200 hover:bg-blue-50"
                            }`}
                        >
                          Edit Campaign
                        </button>
                      )}
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-blue-100">
                      {loading ? (
                        <div className="flex items-center space-x-2 py-8">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                            <BotIcon className="w-5 text-white" />
                          </div>
                          <div className="flex items-center space-x-1">
                            <span className="text-xs text-gray-600 font-medium">
                              AI generating summary
                            </span>
                            <div className="flex space-x-1">
                              <div
                                className="w-1 h-1 bg-blue-600 rounded-full animate-pulse"
                                style={{
                                  animationDelay: "0ms",
                                  animationDuration: "1s",
                                }}
                              ></div>
                              <div
                                className="w-1 h-1 bg-blue-600 rounded-full animate-pulse"
                                style={{
                                  animationDelay: "333ms",
                                  animationDuration: "1s",
                                }}
                              ></div>
                              <div
                                className="w-1 h-1 bg-blue-600 rounded-full animate-pulse"
                                style={{
                                  animationDelay: "666ms",
                                  animationDuration: "1s",
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap text-xs text-gray-700 leading-relaxed">
                          {campaignSummary
                            .split(/(\*\*.*?\*\*)/)
                            .map((part, index) => {
                              if (
                                part.startsWith("**") &&
                                part.endsWith("**")
                              ) {
                                return (
                                  <span key={index} className="font-semibold">
                                    {part.slice(2, -2)}
                                  </span>
                                );
                              }
                              return part;
                            })}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {campaignSummary && (
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-400 p-4 rounded-2xl shadow-sm">
                    <label className="flex items-start space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newProject.research_acknowledged || false}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            research_acknowledged: e.target.checked,
                          })
                        }
                        className="w-3 h-3 mt-1 text-amber-600 rounded-md border-gray-300 focus:ring-amber-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-amber-800 block mb-1">
                          I acknowledge the research process
                        </span>
                        <span className="text-xs text-amber-700">
                          Market research and lead generation will take
                          approximately{" "}
                          {newProject.market_strategy_detailed ? "45" : "5"}{" "}
                          minutes to complete
                        </span>
                      </div>
                    </label>
                  </div>
                )}

                {/* Enhanced Action Buttons */}
                <div className="flex space-x-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={handleCancelForm}
                    className="flex-1 px-4 py-2 text-xs font-bold text-gray-700 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  {!campaignSummary ? (
                    <button
                      type="button"
                      onClick={handleSubmitProject}
                      className="flex-1 px-4 py-2 text-xs font-bold bg-gradient-to-r from-[#0056D2] to-blue-600 text-white rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      Generate Summary
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSubmitProject(true)}
                      disabled={!newProject.research_acknowledged}
                      className="flex-1 px-4 py-2 text-xs font-bold bg-gradient-to-r from-[#0056D2] to-blue-600 text-white rounded-2xl hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
                    >
                      Proceed with Campaign
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* Enhanced Search & Filters */}
          {!showAddForm && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-3 mb-4">
              <div className="flex space-x-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search campaigns..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                >
                  <option value="all">All Campaigns</option>
                  <option value="market research">Market Research</option>
                  <option value="lead generation">Lead Generation</option>
                  <option value="campaign strategy">Campaign Strategy</option>
                  <option value="campaign outreach">Campaign Outreach</option>
                </select>
              </div>
            </div>
          )}

          {/* Enhanced Projects List */}
          {!showAddForm && (
            <div className="space-y-4">
              {Object.entries(filteredGroupedProjects).map(
                ([organization, orgProjects], orgIndex) => (
                  <div
                    key={organization}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden"
                  >
                    {/* Enhanced Organization Header */}
                    <div
                      className="p-4 border-b border-gray-100 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                      onClick={() => toggleOrgCollapse(organization)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#0056D2] to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
                            <Building2 className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h2 className="text-xs font-bold text-gray-900">
                              {organization}
                            </h2>
                            <p className="text-xs text-gray-600">
                              {orgProjects.length} active campaigns
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex space-x-1">
                            {[...new Set(orgProjects.map((p) => p.status))]
                              .slice(0, 2)
                              .map((status, i) => (
                                <span
                                  key={status}
                                  className="px-2 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-full text-xs font-bold"
                                >
                                  {status}
                                </span>
                              ))}
                          </div>
                          {collapsedOrgs[organization] ? (
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                          ) : (
                            <ChevronUp className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                      </div>
                    </div>

                    {!collapsedOrgs[organization] && (
                      <div className="p-4">
                        <style>{cardStyles}</style>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {orgProjects.map((project, projectIndex) => {
                            const projectId = project.execid;
                            const isFlipped = flippedCards.has(projectId);
                            const isLoading = loadingCards.has(projectId);
                            const details = projectDetails[projectId];
                            const errorMessage = errorMessages[projectId];

                            return (
                              <div
                                key={project.execid}
                                className={`flip-card ${isFlipped ? "flipped" : ""
                                  }`}
                              >
                                <div className="flip-card-inner">
                                  {/* Front of the card */}
                                  <div className="flip-card-front bg-white border border-gray-100 hover:border-[#0056D2] hover:shadow-lg transition-all duration-200 group p-4">
                                    <div className="space-y-3 h-full flex flex-col items-start">
                                      <div className="flex items-center justify-between w-full">
                                        <span className="text-xs flex font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                          #{project.project_id.slice(0, 5)}{" "}
                                          <Copy
                                            className="inline-block w-3 h-3 ml-1 cursor-pointer text-gray-400 hover:text-gray-600"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              copyToClipboard(
                                                project.project_id
                                              );
                                            }}
                                          />
                                        </span>
                                        <div className="flex items-center space-x-2">
                                          <span
                                            className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusBadge(
                                              project.status
                                            )}`}
                                          >
                                            {project.status}
                                          </span>
                                          {/* Flip Icon */}
                                          {project.status ===
                                            "Campaign Outreach" && (
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleFlipCard(project);
                                                }}
                                                className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                                title="View Analytics"
                                              >
                                                <svg
                                                  className="w-4 h-4 text-gray-600 hover:text-[#0056D2]"
                                                  fill="none"
                                                  stroke="currentColor"
                                                  viewBox="0 0 24 24"
                                                >
                                                  <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                                  />
                                                </svg>
                                              </button>
                                            )}
                                        </div>
                                      </div>

                                      <h3 className="text-sm font-bold text-gray-900">
                                        {project.campaign_name ||
                                          `Campaign ${projectIndex + 1}`}
                                      </h3>

                                      {project.start_date &&
                                        project.end_date && (
                                          <div className="flex items-center space-x-1 text-xs text-gray-600">
                                            <CalendarDays className="w-3 h-3" />
                                            <span>
                                              {project.start_date} →{" "}
                                              {project.end_date}
                                            </span>
                                          </div>
                                        )}

                                      <div className="flex-grow"></div>

                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleViewProject(project);
                                        }}
                                        className="w-full bg-gradient-to-r from-[#0056D2] to-blue-600 text-white py-2 rounded-xl text-xs font-bold hover:shadow-lg hover:scale-105 transition-all duration-200"
                                      >
                                        View Campaign
                                      </button>
                                    </div>
                                  </div>

                                  {/* Back of the card */}
                                  <div className="flip-card-back bg-white border border-gray-100 shadow-lg">
                                    <div className="h-full flex flex-col">
                                      <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-bold text-gray-900">
                                          Analytics
                                        </h3>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleFlipCard(project);
                                          }}
                                          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                          title="Back to Campaign"
                                        >
                                          <svg
                                            className="w-4 h-4 text-gray-600 hover:text-[#0056D2]"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth={2}
                                              d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                            />
                                          </svg>
                                        </button>
                                      </div>

                                      {isLoading ? (
                                        <div className="flex-1 flex items-center justify-center">
                                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0056D2]"></div>
                                        </div>
                                      ) : errorMessage ? (
                                        <div className="flex-1 flex items-center justify-center">
                                          <p className="text-xs text-red-500 text-center">
                                            {errorMessage}
                                          </p>
                                        </div>
                                      ) : details ? (
                                        <div className="flex-1 overflow-y-auto">
                                          {/* Stats Grid - Compact version */}
                                          <div className="grid grid-cols-2 gap-2 mb-3">
                                            <div className="bg-blue-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Leads
                                              </p>
                                              <p className="text-sm font-bold text-blue-600">
                                                {details.total_leads}
                                              </p>
                                            </div>
                                            <div className="bg-green-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Sent
                                              </p>
                                              <p className="text-sm font-bold text-green-600">
                                                {details.emails_sent}
                                              </p>
                                            </div>
                                            <div className="bg-yellow-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Pending
                                              </p>
                                              <p className="text-sm font-bold text-yellow-600">
                                                {details.emails_pending}
                                              </p>
                                            </div>
                                            <div className="bg-purple-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Phases
                                              </p>
                                              <p className="text-sm font-bold text-purple-600">
                                                {details.total_phases}
                                              </p>
                                            </div>
                                          </div>

                                          <div className="grid grid-cols-2 gap-2 mb-3">
                                            <div className="bg-pink-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Opens
                                              </p>
                                              <p className="text-sm font-bold text-pink-600">
                                                {details.opens}
                                              </p>
                                            </div>
                                            <div className="bg-red-50 rounded-lg p-2 text-center">
                                              <p className="text-xs text-gray-500">
                                                Clicks
                                              </p>
                                              <p className="text-sm font-bold text-red-600">
                                                {details.clicks}
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="flex-1 flex items-center justify-center">
                                          <p className="text-xs text-red-500">
                                            Failed to load details
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          )}

          {/* Enhanced Empty State */}
          {!showAddForm &&
            Object.keys(filteredGroupedProjects).length === 0 && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-white/20 p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-xs font-bold text-gray-900 mb-2">
                  No campaigns found
                </h3>
                <p className="text-xs text-gray-600 mb-6 max-w-md mx-auto">
                  Start driving growth by creating your first sales campaign
                </p>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="bg-gradient-to-r from-[#0056D2] to-blue-600 text-white px-6 py-3 rounded-2xl text-xs font-bold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  Create Your First Campaign
                </button>
              </div>
            )}
        </div>

        {/* Enhanced Add Product Modal */}
        {showAddProductModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 z-50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="border-b border-gray-100 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-gray-900">
                    {isEditingProduct ? "Update Product" : "Add New Product"}
                  </h3>
                  <button
                    onClick={handleCancelProductForm}
                    className="w-8 h-8 flex items-center justify-center rounded-2xl hover:bg-gray-100 transition-all duration-200"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddProduct();
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold text-gray-800 mb-2">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={newProduct.productName}
                      onChange={(e) =>
                        setNewProduct({
                          ...newProduct,
                          productName: e.target.value,
                        })
                      }
                      required
                      className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                      placeholder="Enter product name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={newProduct.productDescription}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            productDescription: e.target.value,
                          })
                        }
                        rows={3}
                        required
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Product description"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Key Features
                      </label>
                      <textarea
                        value={newProduct.keyFeatures}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            keyFeatures: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Key features"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-bold text-gray-800">
                        Product URLs
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const urls = newProduct.productUrls || [""];
                          setNewProduct({
                            ...newProduct,
                            productUrls: [...urls, ""],
                          });
                        }}
                        className="text-xs text-[#0056D2] hover:text-blue-700 font-bold hover:bg-blue-50 px-2 py-1 rounded-lg transition-all duration-200"
                      >
                        + Add URL
                      </button>
                    </div>
                    <div className="space-y-2">
                      {(newProduct.productUrls || [""]).map((url, index) => (
                        <div key={index} className="flex space-x-2">
                          <input
                            type="url"
                            value={url}
                            onChange={(e) => {
                              const urls = [
                                ...(newProduct.productUrls || [""]),
                              ];
                              urls[index] = e.target.value;
                              setNewProduct({
                                ...newProduct,
                                productUrls: urls,
                              });
                            }}
                            className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm transition-all duration-200"
                            placeholder="https://example.com"
                          />
                          {(newProduct.productUrls || [""]).length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const urls = [
                                  ...(newProduct.productUrls || [""]),
                                ];
                                urls.splice(index, 1);
                                setNewProduct({
                                  ...newProduct,
                                  productUrls: urls.length > 0 ? urls : [""],
                                });
                              }}
                              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-red-50 text-red-600 border border-red-200 transition-all duration-200"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Key Benefits
                      </label>
                      <textarea
                        value={newProduct.keyBenefits}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            keyBenefits: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Key benefits"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Differentiators
                      </label>
                      <textarea
                        value={newProduct.differentiators}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            differentiators: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="What makes it unique"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Pricing Tiers
                      </label>
                      <textarea
                        value={newProduct.pricingTiers}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            pricingTiers: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Pricing structure"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Customer Persona
                      </label>
                      <textarea
                        value={newProduct.customerPersona}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            customerPersona: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Target customer profile"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Product offers
                      </label>
                      <textarea
                        value={newProduct.product_offers}
                        onChange={(e) =>
                          setNewProduct({
                            ...newProduct,
                            product_offers: e.target.value,
                          })
                        }
                        rows={3}
                        className="w-full px-3 py-2 text-xs border border-gray-200 rounded-xl focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20 bg-white shadow-sm resize-none transition-all duration-200"
                        placeholder="Pricing structure"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-800 mb-2">
                        Available Platforms
                      </label>
                      <div className="flex gap-3">
                        {["Online", "Offline"].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setNewProduct((prev) => {
                                const selectedValues =
                                  prev.available_platforms || [];
                                if (selectedValues.includes(option)) {
                                  // Deselect
                                  return {
                                    ...prev,
                                    available_platforms: selectedValues.filter(
                                      (v) => v !== option
                                    ),
                                  };
                                } else {
                                  // Select
                                  return {
                                    ...prev,
                                    available_platforms: [
                                      ...selectedValues,
                                      option,
                                    ],
                                  };
                                }
                              })
                            }
                            className={`px-4 py-2 text-xs rounded-xl border transition ${newProduct.available_platforms.includes(option)
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                              }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-[#0056D2] p-3 rounded-r-2xl">
                    <p className="text-xs font-bold text-[#0056D2]">
                      This product will be added to your organization's catalog
                    </p>
                  </div>

                  <div className="flex space-x-3 pt-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handleCancelProductForm}
                      className="flex-1 px-4 py-2 text-xs font-bold text-gray-700 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 text-xs font-bold bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      {isEditingProduct ? "Update Product" : "Add Product"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
