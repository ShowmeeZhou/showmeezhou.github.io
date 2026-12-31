/*
 * All work is shown on a single scrollable homepage.
 * papersAndTalks: one entry for each actual paper or presentation, with its title and PDF/link.
 * projects: computational, independent-study and other academic projects.
 * notes: all lecture, exploratory and reading notes, in one flat list.
 * For original blackboard scans, add paths and captions to the note's originals array.
 */
window.SITE_CONTENT = {
  "profile": {
    "name": "Showmee Zhou",
    "affiliation": "University of Rochester · Mathematics (Honors) & Physics",
    "introduction": "I am an undergraduate at the University of Rochester studying mathematics and physics, with a minor in philosophy. My mathematical interests center on geometric structures, particularly in differential geometry, algebraic and differential topology, mathematical physics, and geometric machine learning.\n\nBeyond mathematics and physics, I enjoy exploring philosophy and psychology. In my free time, I like spending time with friends, watching movies, playing the saxophone, and playing tennis.",
    "photo": "assets/profile.webp",
    "email": "zzhou69@u.rochester.edu",
    "github": "",
    "cv": "assets/Math_CV.pdf"
  },
  "papersAndTalks": [
    {
      "id": "talagrand-time-series",
      "title": "Talagrand Inequality and Time Series Imputation",
      "type": "Published paper",
      "href": "https://math.colgate.edu/~integers/aap4/aap4.pdf",
      "doi": "https://doi.org/10.5281/zenodo.23017789",
      "details": "INTEGERS, Vol. 26A, Article A4 · September 2026",
      "credits": "O. Bernfield, A. Iosevich, J. Iosevich, S. Lyudovik, A. Mayeli, A. Nappo, M. Zhang, and S. Zhou."
    },
    {
      "id": "fourier-time-series",
      "title": "Improved Imputation of Missing Values in Time Series",
      "type": "Research presentation",
      "href": "assets/presentations/ImprovedImputation2025.pdf",
      "details": "StemForAll 2025 · August 8, 2025 · Supervisors: Alex and Joshua Iosevich",
      "credits": "Alex Nappo, Spencer Lyudovyk, Showmee Zhou, Oscar Bernfield, and Mingyu Zhang.",
      "pages": 30,
      "preview": "assets/previews/ImprovedImputation2025.jpg"
    },
    {
      "id": "steenrod-fixed-points",
      "title": "Fixed Points of the Conjugate in the Dual Steenrod Algebra",
      "type": "Research presentation",
      "href": "assets/presentations/Steenrod-Algebra-presentation.pdf",
      "details": "StemForAll 2026 · August 7, 2026 · Supervisors: Elizabeth Tatum and Akshay Sant",
      "credits": "Ishika Jahaly, Logan Singh, and Showmee Zhou.",
      "pages": 46,
      "preview": "assets/previews/Steenrod-Algebra-presentation.jpg"
    },
    {
      "id": "fourier-manifolds",
      "title": "Sampling on Manifolds",
      "type": "Research presentation",
      "href": "assets/presentations/STEMFORALL_2025_Presentation.pdf",
      "details": "University of Rochester · Supervised by S. Kleene",
      "credits": "Z. Guo, N. Gajate, J. Khan, K. Nguyen, and Z. Zhou.",
      "pages": 25,
      "preview": "assets/previews/STEMFORALL_2025_Presentation.jpg"
    },
    {
      "id": "fta",
      "title": "The Fundamental Groups and the Fundamental Theorem of Algebra",
      "type": "Expository paper",
      "href": "assets/papers/The_fundamental_theorem_of_algebra.pdf",
      "details": "MATH 236HW · Honors Abstract Algebra I · Spring 2026",
      "pages": 21,
      "preview": "assets/previews/The_fundamental_theorem_of_algebra.jpg"
    },
    {
      "id": "euler",
      "title": "The Geometry of Incompressible Fluid Motion: A Variational Derivation of the Euler Equations",
      "type": "Expository paper",
      "href": "assets/papers/The_Euler_Arnold_Equation.pdf",
      "details": "Spring 2026",
      "pages": 20,
      "preview": "assets/previews/The_Euler_Arnold_Equation.jpg"
    },
    {
      "id": "modal",
      "title": "On the Logical Asymmetry Between the Modal Ontological Argument and Its Reverse",
      "type": "Expository paper",
      "href": "assets/papers/On_the_Modal_Ontological_Argument_and_its_Symmetry_Problem.pdf",
      "details": "2026",
      "pages": 15,
      "preview": "assets/previews/On_the_Modal_Ontological_Argument_and_its_Symmetry_Problem.jpg"
    }
  ],
  "projects": [
    {
      "title": "Numerical Methods for Partial Differential Equations",
      "type": "Computational project",
      "date": "Fall 2026",
      "group": "Projects",
      "area": "MATH 281 · Applied Boundary Value Problems",
      "description": "Modeled advection, diffusion, heat, and Burgers’ equations using finite-difference and Fourier spectral methods; investigated numerical accuracy, stability, spectra, and energy evolution in Python.",
      "id": "numerical-pde"
    }
  ],
  "notes": [
    {
      "id": "multivariable-analysis",
      "title": "Multivariable Analysis on Manifolds",
      "subject": "Analysis",
      "type": "Lecture notes",
      "description": "Differential calculus, Taylor expansion and optimization, multivariable integration, change of variables, and integrals on manifolds.",
      "pages": 38,
      "typeset": "assets/papers/Multivariable_Analysis_on_Manifolds.pdf",
      "preview": "assets/previews/Multivariable_Analysis_on_Manifolds.jpg",
      "originals": [
        {
          "src": "assets/original-notes/multivariable-analysis/change-of-variables/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Change of Variables"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/change-of-variables/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Change of Variables"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/change-of-variables/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Change of Variables"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/change-of-variables/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Change of Variables"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/05.png",
          "caption": "05",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/06.png",
          "caption": "06",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/07.png",
          "caption": "07",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/08.png",
          "caption": "08",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/09.png",
          "caption": "09",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/10.png",
          "caption": "10",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/11.png",
          "caption": "11",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/12.png",
          "caption": "12",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/13.png",
          "caption": "13",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/14.png",
          "caption": "14",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/15.png",
          "caption": "15",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differential-form/16.png",
          "caption": "16",
          "kind": "image",
          "group": "Differential form"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differentiation-review/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Differentiation Review"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differentiation-review/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Differentiation Review"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differentiation-review/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Differentiation Review"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/green-s-theorem/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Green's Theorem"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/green-s-theorem/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Green's Theorem"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/green-s-theorem/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Green's Theorem"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/green-s-theorem/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Green's Theorem"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/green-s-theorem/05.png",
          "caption": "05",
          "kind": "image",
          "group": "Green's Theorem"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/hessian-standing-points/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Hessian & standing points"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/hessian-standing-points/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Hessian & standing points"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/05.png",
          "caption": "05",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/integration/06.png",
          "caption": "06",
          "kind": "image",
          "group": "Integration"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/differentiation-review/03.png",
          "caption": "01",
          "kind": "image",
          "group": "Inv. & Imp."
        },
        {
          "src": "assets/original-notes/multivariable-analysis/line-integral/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Line integral"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/line-integral/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Line integral"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/line-integral/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Line integral"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/line-integral/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Line integral"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/midterm-2-lagrange-multiplier/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Midterm 2 + Lagrange Multiplier"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/midterm-2-lagrange-multiplier/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Midterm 2 + Lagrange Multiplier"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/05.png",
          "caption": "05",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/06.png",
          "caption": "06",
          "kind": "image",
          "group": "Volumne"
        },
        {
          "src": "assets/original-notes/multivariable-analysis/volumne/07.png",
          "caption": "07",
          "kind": "image",
          "group": "Volumne"
        }
      ]
    },
    {
      "id": "calculus-of-variations",
      "title": "Calculus of Variations and Conservation Laws",
      "subject": "Analysis",
      "type": "Lecture notes",
      "description": "Functionals, variational derivatives, the Euler–Lagrange equation, constraints, and applications to geodesics and mechanics.",
      "pages": 18,
      "typeset": "assets/papers/Calculus_of_Variation.pdf",
      "preview": "assets/previews/Calculus_of_Variation.jpg",
      "originals": []
    },
    {
      "id": "point-set-topology",
      "title": "Point-Set Topology",
      "subject": "Geometry & Topology",
      "type": "Lecture notes",
      "description": "Closure, Hausdorff spaces, continuity, product and quotient topologies, connectedness, compactness, and separation axioms.",
      "pages": 23,
      "typeset": "assets/papers/Point_Set_Topology.pdf",
      "preview": "assets/previews/Point_Set_Topology.jpg",
      "originals": [
        {
          "src": "assets/original-notes/point-set-topology/closure-hausdorff/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Closure & Hausdorff"
        },
        {
          "src": "assets/original-notes/point-set-topology/closure-hausdorff/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Closure & Hausdorff"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/compactness.pdf",
          "caption": "Compactness",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-01.png",
          "caption": "Compactness 01",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-02.png",
          "caption": "Compactness 02",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-03.png",
          "caption": "Compactness 03",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-04.png",
          "caption": "Compactness 04",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-05.png",
          "caption": "Compactness 05",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/compactness/compactness-06.png",
          "caption": "Compactness 06",
          "kind": "image",
          "group": "Compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/components.pdf",
          "caption": "components",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/connectedness/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Connectedness"
        },
        {
          "src": "assets/original-notes/point-set-topology/connectedness/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Connectedness"
        },
        {
          "src": "assets/original-notes/point-set-topology/connectedness/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Connectedness"
        },
        {
          "src": "assets/original-notes/point-set-topology/connectedness/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Connectedness"
        },
        {
          "src": "assets/original-notes/point-set-topology/continuity-product-topology/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Continuity & Product Topology"
        },
        {
          "src": "assets/original-notes/point-set-topology/continuity-product-topology/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Continuity & Product Topology"
        },
        {
          "src": "assets/original-notes/point-set-topology/continuity-product-topology/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Continuity & Product Topology"
        },
        {
          "src": "assets/original-notes/point-set-topology/countability-separability-axioms/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Countability & separability Axioms"
        },
        {
          "src": "assets/original-notes/point-set-topology/countability-separability-axioms/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Countability & separability Axioms"
        },
        {
          "src": "assets/original-notes/point-set-topology/countability-separability-axioms/03.png",
          "caption": "03",
          "kind": "image",
          "group": "Countability & separability Axioms"
        },
        {
          "src": "assets/original-notes/point-set-topology/countability-separability-axioms/04.png",
          "caption": "04",
          "kind": "image",
          "group": "Countability & separability Axioms"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/cut-paste-analysis.pdf",
          "caption": "Cut & paste analysis",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/diff-geometry-review.pdf",
          "caption": "Diff Geometry Review",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/lie-group.pdf",
          "caption": "Lie group",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/local-compactness/01.png",
          "caption": "01",
          "kind": "image",
          "group": "Local compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/local-compactness/02.png",
          "caption": "02",
          "kind": "image",
          "group": "Local compactness"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/quotient-topology.pdf",
          "caption": "Quotient Topology",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/point-set-topology/quotient-topology/quotient-topology-01.png",
          "caption": "Quotient Topology 01",
          "kind": "image",
          "group": "Quotient Topology"
        },
        {
          "src": "assets/original-notes/point-set-topology/quotient-topology/quotient-topology-02.png",
          "caption": "Quotient Topology 02",
          "kind": "image",
          "group": "Quotient Topology"
        },
        {
          "src": "assets/original-notes/point-set-topology/pdf/topological-manifold.pdf",
          "caption": "Topological manifold",
          "kind": "pdf",
          "group": "PDF scans"
        }
      ],
      "course": "MATH 240H · Introduction to Topology"
    },
    {
      "id": "smooth-manifolds",
      "title": "Smooth Manifolds",
      "subject": "Geometry & Topology",
      "type": "Lecture notes",
      "description": "Smooth structures, tangent spaces, smooth maps, partitions of unity, tensor fields, Riemannian metrics, connections, parallel transport, and geodesics.",
      "pages": 81,
      "typeset": "assets/papers/Smooth_Manifolds.pdf",
      "preview": "assets/previews/Smooth_Manifolds.jpg",
      "originals": []
    },
    {
      "id": "uniform",
      "title": "Uniform Convergence",
      "subject": "Geometry & Topology",
      "type": "Supplementary notes",
      "description": "A short standalone set of notes on the uniform topology, the uniform metric, and convergence of functions.",
      "pages": 4,
      "typeset": "assets/papers/Uniform_Convergence.pdf",
      "preview": "assets/previews/Uniform_Convergence.jpg",
      "originals": []
    },
    {
      "id": "steenrod",
      "title": "Introduction to Steenrod Algebra",
      "subject": "Algebra",
      "type": "Reading notes",
      "description": "Transcribed notes on algebraic preliminaries for studying the Steenrod algebra, including rings, ideals, cosets, and quotient groups.",
      "pages": 5,
      "typeset": "assets/papers/Introduction_to_Steenrod_Algebra.pdf",
      "preview": "assets/previews/Introduction_to_Steenrod_Algebra.jpg",
      "originals": []
    },
    {
      "id": "quantum-mechanics",
      "title": "Quantum Mechanics",
      "subject": "Physics",
      "type": "Lecture notes",
      "description": "The Schrödinger equation, harmonic oscillator, Hilbert-space formalism, uncertainty relations, and further topics in quantum mechanics.",
      "pages": 34,
      "typeset": "assets/papers/Quantum_Mechanics.pdf",
      "preview": "assets/previews/Quantum_Mechanics.jpg",
      "originals": [],
      "course": "PHYS 237"
    },
    {
      "id": "fourier-analysis",
      "title": "Fourier Analysis",
      "subject": "Analysis",
      "type": "Original notes",
      "description": "Fourier series, Fourier transforms and their differentiation properties, convolution, Parseval’s and Plancherel’s theorems, the discrete Fourier transform, the wave equation, and the uncertainty principle.",
      "originals": [
        {
          "src": "assets/original-notes/fourier-analysis/pdf/convolution-parseval-plancherel-theorem.pdf",
          "caption": "Convolution & Parseval & Plancherel Theorem",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/fourier-analysis/pdf/derivation-of-wave-equation-and-its-solution.pdf",
          "caption": "Derivation of wave equation and its solution",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/fourier-analysis/pdf/discrete-fourier-transform.pdf",
          "caption": "Discrete Fourier Transform",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/fourier-analysis/pdf/fourier-series.pdf",
          "caption": "Fourier series",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/fourier-analysis/pdf/fourier-transform-derivatives.pdf",
          "caption": "Fourier transform & derivatives",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/fourier-analysis/pdf/heisenberg-up-derivation.pdf",
          "caption": "Heisenberg UP Derivation",
          "kind": "pdf",
          "group": "PDF scans"
        }
      ]
    },
    {
      "id": "general-relativity",
      "title": "General Relativity",
      "subject": "Physics",
      "type": "Original notes",
      "description": "Special relativity, Lorentz transformations, relativistic mechanics, differential-geometric preliminaries, the equivalence principle, and gravitational waves.",
      "course": "PHYS 231",
      "originals": [
        {
          "src": "assets/original-notes/general-relativity/pdf/diff-geometry-review.pdf",
          "caption": "Diff Geometry Review",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/general-relativity/pdf/equivalence-principle.pdf",
          "caption": "Equivalence Principle",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/general-relativity/pdf/gravitational-wave.pdf",
          "caption": "Gravitational wave",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/general-relativity/pdf/lorentz-transformations.pdf",
          "caption": "Lorentz Transformations",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/general-relativity/pdf/relativistic-mechanics.pdf",
          "caption": "Relativistic mechanics",
          "kind": "pdf",
          "group": "PDF scans"
        },
        {
          "src": "assets/original-notes/general-relativity/pdf/special-relativity.pdf",
          "caption": "Special relativity",
          "kind": "pdf",
          "group": "PDF scans"
        }
      ]
    }
  ],
  "beyond": [
    {
      "id": "beyond-school-of-athens",
      "title": "The School of Athens: Identification of Figures",
      "type": "Annotated artwork",
      "href": "assets/beyond-numbers/The_School_of_Athens_Identification.jpg",
      "details": "Raphael · 26 identified figures and architectural details"
    },
    {
      "id": "beyond-kant",
      "title": "Kant Study Guide",
      "type": "Study guide",
      "href": "assets/beyond-numbers/Kant_Study_Guide.pdf",
      "editable": "assets/beyond-numbers/Kant_Study_Guide.docx",
      "details": "Inaugural Dissertation and Critique of Pure Reason",
      "pages": 19
    },
    {
      "id": "beyond-language",
      "title": "Philosophy of Language — Midterm Review",
      "type": "Study guide",
      "href": "assets/beyond-numbers/Philosophy_of_Language_Midterm_Review.pdf",
      "pages": 54
    },
    {
      "id": "beyond-error-theory",
      "title": "The Road to Error Theory",
      "type": "Essay",
      "href": "assets/beyond-numbers/The_Road_to_Error_Theory.pdf",
      "pages": 11
    },
    {
      "id": "beyond-modal-argument",
      "title": "On the Logical Asymmetry Between the Modal Ontological Argument and Its Reverse",
      "type": "Expository paper",
      "href": "assets/beyond-numbers/On_the_Logical_Asymmetry_Between_the_Modal_Ontological_Argument_and_Its_Reverse.pdf",
      "pages": 15
    },
    {
      "id": "beyond-religiosity",
      "title": "Religiosity and Depression",
      "type": "Extended essay",
      "href": "assets/beyond-numbers/Religiosity_and_Depression.pdf",
      "details": "To What Extent Does Religiosity Prevent the Development of Depression? · 2024",
      "pages": 21
    }
  ],
  "cvSections": [
    {
      "heading": "Education",
      "items": [
        {
          "title": "University of Rochester",
          "date": "Expected May 2028",
          "description": "B.S. in Mathematics (Honors); B.A. in Physics; Minor in Philosophy. Dean’s List, 2024–present."
        }
      ]
    },
    {
      "heading": "Research interests",
      "items": [
        {
          "title": "Geometry and mathematical physics",
          "description": "Differential geometry, algebraic and differential topology, geometric analysis, mathematical physics, and geometric machine learning."
        }
      ]
    },
    {
      "heading": "Research experience",
      "items": [
        {
          "title": "Fixed Points in the Steenrod Algebra",
          "type": "Research assistant",
          "date": "Summer 2026–present",
          "description": "Prof. Elizabeth Tatum · Investigating fixed-point spaces of the dual Steenrod algebra, computationally determining bases and preparing a manuscript on their dimensions. Formalized an AI-assisted proof in Lean."
        },
        {
          "title": "Fourier Analysis and Recovery of Missing Data in Time Series",
          "type": "Research assistant",
          "date": "September 2025–Fall 2026",
          "description": "Prof. Alex Iosevich · Developed Fourier-based methods for missing time-series data, sharpening recovery and denoising bounds with Talagrand-type concentration inequalities; conducted numerical experiments in Python."
        },
        {
          "title": "Fourier Uncertainty Principles on Riemannian Manifolds",
          "type": "Research assistant",
          "date": "Summer 2025",
          "description": "Prof. S. Kleene · Studied uncertainty principles and sampling theory on compact Riemannian manifolds, and computationally analyzed Laplace–Beltrami eigenfunctions on symmetric surfaces."
        }
      ]
    },
    {
      "heading": "Publication and selected writing",
      "items": [
        {
          "title": "Talagrand Inequality and Time Series Imputation",
          "type": "Published research article · INTEGERS, Vol. 26A, Article A4",
          "date": "September 2026",
          "link": "https://math.colgate.edu/~integers/aap4/aap4.pdf",
          "linkLabel": "Full article",
          "doi": "https://doi.org/10.5281/zenodo.23017789"
        },
        {
          "title": "The Fundamental Groups and the Fundamental Theorem of Algebra",
          "type": "Expository paper",
          "date": "Spring 2026",
          "link": "assets/papers/The_fundamental_theorem_of_algebra.pdf",
          "linkLabel": "PDF"
        },
        {
          "title": "The Geometry of Incompressible Fluid Motion: A Variational Derivation of the Euler Equations",
          "type": "Expository paper",
          "date": "Spring 2026",
          "link": "assets/papers/The_Euler_Arnold_Equation.pdf",
          "linkLabel": "PDF"
        },
        {
          "title": "On the Logical Asymmetry Between the Modal Ontological Argument and Its Reverse",
          "type": "Expository paper",
          "date": "2026",
          "link": "assets/papers/On_the_Modal_Ontological_Argument_and_its_Symmetry_Problem.pdf",
          "linkLabel": "PDF"
        }
      ]
    },
    {
      "heading": "Teaching experience",
      "items": [
        {
          "title": "Incoming Teaching Assistant · PHYS 237: Quantum Mechanics",
          "date": "Spring 2027"
        },
        {
          "title": "Incoming Teaching Assistant · MATH 143: Calculus 3",
          "date": "Spring 2027"
        },
        {
          "title": "Mathematics Tutor · The Learning Center",
          "date": "Fall 2026–present"
        },
        {
          "title": "Lab Teaching Intern · PHYS 142: Electricity and Magnetism (Honors)",
          "date": "Fall 2026"
        },
        {
          "title": "Teaching Assistant · MATH 161: Calculus I",
          "date": "Fall 2026"
        },
        {
          "title": "Teaching Assistant · PHIL 110: Introduction to Logic",
          "date": "Fall 2025–Spring 2026"
        }
      ]
    },
    {
      "heading": "Leadership and activities",
      "items": [
        {
          "title": "Society of Physics Students",
          "type": "Outreach Chair",
          "date": "2024–present"
        },
        {
          "title": "Varsity Debate Union",
          "type": "British Parliamentary Debater",
          "date": "2024–present"
        },
        {
          "title": "Club Tennis",
          "type": "Social Chair",
          "date": "2024–2025"
        },
        {
          "title": "Medallion Leadership Program",
          "date": "2026",
          "description": "Level II completed."
        }
      ]
    },
    {
      "heading": "Technical skills and languages",
      "items": [
        {
          "title": "Programming and computing",
          "description": "Python (scientific computing and numerical methods), Lean (formal proof verification), LaTeX."
        },
        {
          "title": "Languages",
          "description": "English, Chinese, and Greek (fluent); French (intermediate, CEFR B1)."
        }
      ]
    }
  ]
};
