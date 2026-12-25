// Academic calculators: LTPS attendance, SGPA, CGPA, CGPA-to-percent, ERP paste parser, attendance planner.
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer (if present)
  const currentYearEl = document.getElementById("currentYear")
  if (currentYearEl) currentYearEl.textContent = new Date().getFullYear()

  // Dark Theme Toggle (optional)
  const themeToggle = document.getElementById("themeToggle")
  const body = document.body
  
  // Check for saved theme preference or default to light mode
  if (themeToggle) {
    const currentTheme = localStorage.getItem("theme") || "light"
    if (currentTheme === "dark") {
      body.classList.add("dark-theme")
      themeToggle.innerHTML = '<span style="font-size: 1.1rem;">☀️</span><span>Light Mode</span>'
    }

    themeToggle.addEventListener("click", function() {
      body.classList.toggle("dark-theme")

      if (body.classList.contains("dark-theme")) {
        themeToggle.innerHTML = '<span style="font-size: 1.1rem;">☀️</span><span>Light Mode</span>'
        localStorage.setItem("theme", "dark")
      } else {
        themeToggle.innerHTML = '<span style="font-size: 1.1rem;">🌙</span><span>Dark Mode</span>'
        localStorage.setItem("theme", "light")
      }
    })
  }

  // Animate elements on load
  animateElementsOnLoad()

  // Enhanced Tab Navigation with smooth transitions
  const navTabs = document.querySelectorAll(".nav-tab")
  const calculatorSections = document.querySelectorAll(".calculator-section")

  function switchTab(targetTabId) {
    // Remove active class from all tabs
    navTabs.forEach((t) => t.classList.remove("active"))
    
    // Add active class to target tab
    const targetTab = document.querySelector(`[data-tab="${targetTabId}"]`)
    if (targetTab) {
      targetTab.classList.add("active")
    }

    // Hide all sections first
    calculatorSections.forEach((section) => {
      section.classList.remove("active")
    })

    // Show target section immediately
    const targetSection = document.getElementById(targetTabId)
    if (targetSection) {
      targetSection.classList.add("active")
    }
  }

  navTabs.forEach((tab) => {
    tab.addEventListener("click", function (e) {
      e.preventDefault()
      
      // If already active, do nothing
      if (this.classList.contains("active")) return

      const tabId = this.getAttribute("data-tab")
      switchTab(tabId)
    })
  })

  // Initialize first tab as active
  if (navTabs.length > 0) {
    const firstTab = navTabs[0]
    const firstTabId = firstTab.getAttribute("data-tab")
    
    // Remove all active classes
    calculatorSections.forEach((section) => {
      section.classList.remove("active")
    })
    
    // Show first section
    const firstSection = document.getElementById(firstTabId)
    if (firstSection) {
      firstSection.classList.add("active")
    }
  }

  // Ripple effect on buttons
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const x = e.clientX - this.getBoundingClientRect().left
      const y = e.clientY - this.getBoundingClientRect().top

      const ripple = document.createElement("span")
      ripple.classList.add("ripple")
      ripple.style.left = `${x}px`
      ripple.style.top = `${y}px`

      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })

  // Animate elements on load
  function animateElementsOnLoad() {
    const elements = document.querySelectorAll(".header, .nav-tabs, .content")
    elements.forEach((el, index) => {
      el.style.opacity = "1"
      el.style.transform = "translateY(0)"
    })
  }

  // Helper function to animate number values
  function animateValue(element, start, end, duration) {
    let startTimestamp = null
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / duration, 1)
      const value = progress * (end - start) + start
      element.textContent = Number.parseFloat(value).toFixed(2)
      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }
    window.requestAnimationFrame(step)
  }

  // Helper function to show notifications
  function showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification ${type}`
    notification.textContent = message

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.classList.add("show")
    }, 10)

    setTimeout(() => {
      notification.classList.remove("show")
      setTimeout(() => {
        notification.remove()
      }, 300)
    }, 3000)
  }

  // Attendance Calculator
  const calculateAttendanceBtn = document.getElementById("calculateAttendance")
  const resetAttendanceBtn = document.getElementById("resetAttendance")
  const attendanceResults = document.getElementById("attendanceResults")
  const subjectResultEl = document.getElementById("subjectResult")
  const overallAttendanceEl = document.getElementById("overallAttendance")
  const componentAnalysisEl = document.getElementById("componentAnalysis")
  const attendanceStatusEl = document.getElementById("attendanceStatus")
  const attendanceValueEl = document.getElementById("attendanceValue")

  if(calculateAttendanceBtn) calculateAttendanceBtn.addEventListener("click", function () {
    // Add loading animation
    this.disabled = true
    this.querySelector(".btn-content").textContent = "Calculating..."
    this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      calculateAttendance()

      // Reset button
      this.disabled = false
      this.querySelector(".btn-content").textContent = "Calculate"
      this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-calculator"></i>'
    }, 800)
  })

  if(resetAttendanceBtn) resetAttendanceBtn.addEventListener("click", resetAttendanceForm)

  const calculateAttendance = () => {
    const subjectName = document.getElementById("subjectName").value || "N/A"
    const lecturePercentage = Number.parseFloat(document.getElementById("lecturePercentage").value) || null
    const tutorialPercentage = Number.parseFloat(document.getElementById("tutorialPercentage").value) || null
    const practicalPercentage = Number.parseFloat(document.getElementById("practicalPercentage").value) || null
    const skillingPercentage = Number.parseFloat(document.getElementById("skillingPercentage").value) || null
    const weights = { lecture: 1.0, tutorial: 1.0, practical: 0.5, skilling: 0.25 }
    let totalWeight = 0
    let weightedSum = 0
    const components = [
      { percentage: lecturePercentage, weight: weights.lecture, name: "Lecture" },
      { percentage: tutorialPercentage, weight: weights.tutorial, name: "Tutorial" },
      { percentage: practicalPercentage, weight: weights.practical, name: "Practical" },
      { percentage: skillingPercentage, weight: weights.skilling, name: "Skilling" },
    ]

    const analysis = components
      .map((component, index) => {
        if (component.percentage !== null) {
          totalWeight += component.weight
          weightedSum += component.percentage * component.weight
          return `<li style="--i:${index}"><strong>${component.name}:</strong> ${component.percentage}%</li>`
        }
        return ""
      })
      .filter(Boolean)

    if (totalWeight === 0) {
      showNotification("Please provide percentages for at least one component.", "warning")
      return
    }

    const overallAttendance = Math.ceil(weightedSum / totalWeight)

    // Update result elements
    subjectResultEl.textContent = `Subject: ${subjectName}`
    overallAttendanceEl.textContent = `Overall Attendance: ${overallAttendance}%`
    componentAnalysisEl.innerHTML = analysis.join("")

    // Update progress circle
    const progressBar = document.querySelector("#attendanceResults .progress-bar")
    const circumference = 2 * Math.PI * 45 // 45 is the radius
    progressBar.style.strokeDasharray = circumference
    const offset = circumference - (overallAttendance / 100) * circumference

    // Animate the progress
    progressBar.style.strokeDashoffset = circumference
    setTimeout(() => {
      progressBar.style.strokeDashoffset = offset
    }, 100)

    // Set color based on attendance
    if (overallAttendance >= 75) {
      progressBar.style.stroke = "#28a745" // Green
      attendanceStatusEl.textContent = "Good Standing"
      attendanceStatusEl.className = "status-badge good"
    } else if (overallAttendance >= 65) {
      progressBar.style.stroke = "#ffc107" // Yellow
      attendanceStatusEl.textContent = "Warning: Attendance Below 75%"
      attendanceStatusEl.className = "status-badge warning"
    } else {
      progressBar.style.stroke = "#dc3545" // Red
      attendanceStatusEl.textContent = "Danger: Very Low Attendance"
      attendanceStatusEl.className = "status-badge danger"
    }

    // Update value with animation
    animateValue(attendanceValueEl, 0, overallAttendance, 1000)

    // Show results with animation
    attendanceResults.classList.remove("hidden")
    attendanceResults.classList.add("show")
  }

  function resetAttendanceForm() {
    document.getElementById("subjectName").value = ""
    document.getElementById("lecturePercentage").value = ""
    document.getElementById("tutorialPercentage").value = ""
    document.getElementById("practicalPercentage").value = ""
    document.getElementById("skillingPercentage").value = ""
    attendanceResults.classList.remove("show")

    // Add a small delay before hiding completely
    setTimeout(() => {
      attendanceResults.classList.add("hidden")
    }, 500)
  }

  // SGPA Calculator
  const generateSubjectsBtn = document.getElementById("generateSubjects")
  const calculateSGPABtn = document.getElementById("calculateSGPA")
  const resetSGPABtn = document.getElementById("resetSGPA")
  const subjectsContainer = document.getElementById("subjectsContainer")
  const sgpaResults = document.getElementById("sgpaResults")
  const sgpaValueEl = document.getElementById("sgpaValue")
  const sgpaStatusEl = document.getElementById("sgpaStatus")
  const creditDistributionEl = document.getElementById("creditDistribution")

  generateSubjectsBtn.addEventListener("click", generateSubjectInputs)
  calculateSGPABtn.addEventListener("click", function () {
    // Add loading animation
    this.disabled = true
    this.querySelector(".btn-content").textContent = "Calculating..."
    this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      calculateSGPA()

      // Reset button
      this.disabled = false
      this.querySelector(".btn-content").textContent = "Calculate SGPA"
      this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-calculator"></i>'
    }, 800)
  })
  resetSGPABtn.addEventListener("click", resetSGPAForm)

  function generateSubjectInputs() {
    const numSubjects = Number.parseInt(document.getElementById("numSubjects").value) || 0

    if (numSubjects <= 0 || numSubjects > 12) {
      showNotification("Please enter a valid number of subjects (1-12).", "warning")
      return
    }

    // Clear previous inputs with animation
    if (subjectsContainer.children.length > 0) {
      Array.from(subjectsContainer.children).forEach((child, index) => {
        setTimeout(() => {
          child.style.opacity = "0"
          child.style.transform = "translateX(20px)"
        }, index * 50)
      })

      setTimeout(
        () => {
          subjectsContainer.innerHTML = ""
          createSubjectRows()
        },
        subjectsContainer.children.length * 50 + 100,
      )
    } else {
      createSubjectRows()
    }

    function createSubjectRows() {
      for (let i = 1; i <= numSubjects; i++) {
        const subjectRow = buildSubjectRow(i)
        subjectRow.style.opacity = "0"
        subjectRow.style.transform = "translateX(-20px)"

        subjectsContainer.appendChild(subjectRow)

        // Animate each row
        setTimeout(() => {
          subjectRow.style.transition = "all 0.3s ease"
          subjectRow.style.opacity = "1"
          subjectRow.style.transform = "translateX(0)"
        }, i * 60)
      }
      updateSgpaLiveTotals()
    }
  }

  // One SGPA subject row; ids subject{i}/credit{i}/grade{i} are what calculateSGPA reads
  function buildSubjectRow(i) {
    const subjectRow = document.createElement("div")
    subjectRow.className = "subject-row"
    subjectRow.innerHTML = `
      <div class="input-wrapper">
        <label class="sr-only" for="subject${i}">Subject ${i} name</label>
        <span class="subject-index" aria-hidden="true">${i}</span>
        <input type="text" id="subject${i}" placeholder="Subject ${i}" autocomplete="off">
      </div>
      <div class="input-wrapper">
        <label class="sr-only" for="credit${i}">Subject ${i} credits</label>
        <input type="number" id="credit${i}" min="1" max="4" step="0.5" inputmode="decimal" placeholder="Credits">
      </div>
      <div class="input-wrapper">
        <label class="sr-only" for="grade${i}">Subject ${i} grade points</label>
        <input type="number" id="grade${i}" min="0" max="10" step="0.1" inputmode="decimal" placeholder="Grade pts">
      </div>
    `
    return subjectRow
  }

  // Add / remove a single row without clearing values already entered
  const addSubjectBtn = document.getElementById("addSubject")
  const removeSubjectBtn = document.getElementById("removeSubject")
  const numSubjectsInput = document.getElementById("numSubjects")
  const sgpaLiveTotalsEl = document.getElementById("sgpaLiveTotals")

  function updateSgpaLiveTotals() {
    if (!sgpaLiveTotalsEl) return
    const rows = subjectsContainer.querySelectorAll(".subject-row").length
    let credits = 0
    for (let i = 1; i <= rows; i++) {
      credits += Number.parseFloat(document.getElementById(`credit${i}`)?.value || 0) || 0
    }
    sgpaLiveTotalsEl.textContent = `${rows} subject${rows === 1 ? "" : "s"} · ${credits} credit${credits === 1 ? "" : "s"}`
    if (addSubjectBtn) addSubjectBtn.disabled = rows >= 12
    if (removeSubjectBtn) removeSubjectBtn.disabled = rows <= 1
  }

  if (addSubjectBtn) addSubjectBtn.addEventListener("click", () => {
    const count = subjectsContainer.querySelectorAll(".subject-row").length
    if (count >= 12) {
      showNotification("You can add up to 12 subjects.", "warning")
      return
    }
    const row = buildSubjectRow(count + 1)
    subjectsContainer.appendChild(row)
    numSubjectsInput.value = count + 1
    row.querySelector("input").focus()
    updateSgpaLiveTotals()
  })

  if (removeSubjectBtn) removeSubjectBtn.addEventListener("click", () => {
    const rows = subjectsContainer.querySelectorAll(".subject-row")
    if (rows.length <= 1) return
    rows[rows.length - 1].remove()
    numSubjectsInput.value = rows.length - 1
    updateSgpaLiveTotals()
  })

  subjectsContainer.addEventListener("input", updateSgpaLiveTotals)

  // Start with the default number of subject rows ready to fill
  createDefaultSubjectRows()
  function createDefaultSubjectRows() {
    const count = Number.parseInt(numSubjectsInput.value) || 6
    for (let i = 1; i <= count; i++) subjectsContainer.appendChild(buildSubjectRow(i))
    updateSgpaLiveTotals()
  }

  function calculateSGPA() {
    const numSubjects = Number.parseInt(document.getElementById("numSubjects").value) || 0
    let totalPoints = 0
    let totalCredits = 0
    const subjectData = []

    // Loop through all subjects
    for (let i = 1; i <= numSubjects; i++) {
      const subjectName = document.getElementById(`subject${i}`)?.value || `Subject ${i}`
      const credit = Number.parseFloat(document.getElementById(`credit${i}`)?.value || 0)
      const grade = Number.parseFloat(document.getElementById(`grade${i}`)?.value || 0)

      if (credit > 0 && grade >= 0) {
        totalPoints += grade * credit
        totalCredits += credit
        subjectData.push({ name: subjectName, credit, grade })
      }
    }

    if (totalCredits === 0) {
      showNotification("Please enter valid credits and grades for at least one subject.", "warning")
      return
    }

    // Calculate SGPA
    const sgpa = totalPoints / totalCredits

    // Generate credit distribution HTML
    let distributionHTML = '<div class="credit-chart">'
    subjectData.forEach((subject, index) => {
      const percentage = (subject.credit / totalCredits) * 100
      distributionHTML += `
        <div class="credit-item" style="--i:${index}">
          <div class="credit-bar" style="width: ${percentage}%"></div>
          <div class="credit-label">${subject.name}: ${subject.credit} credits (${percentage.toFixed(1)}%)</div>
        </div>
      `
    })
    distributionHTML += "</div>"

    creditDistributionEl.innerHTML = distributionHTML

    // Update progress circle
    const progressBar = document.querySelector("#sgpaResults .progress-bar")
    const circumference = 2 * Math.PI * 45 // 45 is the radius
    progressBar.style.strokeDasharray = circumference
    const offset = circumference - (sgpa / 10) * circumference

    // Animate the progress
    progressBar.style.strokeDashoffset = circumference
    setTimeout(() => {
      progressBar.style.strokeDashoffset = offset
    }, 100)

    // Set color and status based on SGPA
    let statusText, statusClass, color
    if (sgpa >= 9) {
      color = "#28a745" // Green
      statusText = "Outstanding Performance!"
      statusClass = "good"
    } else if (sgpa >= 8) {
      color = "#28a745" // Green
      statusText = "Excellent Performance!"
      statusClass = "good"
    } else if (sgpa >= 7) {
      color = "#17a2b8" // Blue
      statusText = "Very Good Performance!"
      statusClass = "good"
    } else if (sgpa >= 6) {
      color = "#ffc107" // Yellow
      statusText = "Good Performance!"
      statusClass = "warning"
    } else {
      color = "#dc3545" // Red
      statusText = "Need Improvement"
      statusClass = "danger"
    }

    progressBar.style.stroke = color
    sgpaStatusEl.textContent = statusText
    sgpaStatusEl.className = `status-badge ${statusClass}`

    // Update value with animation
    animateValue(sgpaValueEl, 0, sgpa.toFixed(2), 1000)

    // Show results with animation
    sgpaResults.classList.remove("hidden")
    sgpaResults.classList.add("show")
  }

  function resetSGPAForm() {
    document.getElementById("numSubjects").value = "6"
    subjectsContainer.innerHTML = ""
    createDefaultSubjectRows()
    sgpaResults.classList.remove("show")

    // Add a small delay before hiding completely
    setTimeout(() => {
      sgpaResults.classList.add("hidden")
    }, 500)
  }

  // CGPA Calculator
  const calculateCGPABtn = document.getElementById("calculateCGPA")
  const resetCGPABtn = document.getElementById("resetCGPA")
  const cgpaResults = document.getElementById("cgpaResults")
  const cgpaValueEl = document.getElementById("cgpaValue")
  const cgpaStatusEl = document.getElementById("cgpaStatus")
  const creditSummaryEl = document.getElementById("creditSummary")

  calculateCGPABtn.addEventListener("click", function () {
    // Add loading animation
    this.disabled = true
    this.querySelector(".btn-content").textContent = "Calculating..."
    this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      calculateCGPA()

      // Reset button
      this.disabled = false
      this.querySelector(".btn-content").textContent = "Calculate CGPA"
      this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-calculator"></i>'
    }, 800)
  })
  resetCGPABtn.addEventListener("click", resetCGPAForm)

  function calculateCGPA() {
    const previousCGPA = Number.parseFloat(document.getElementById("previousCGPA").value) || 0
    const previousCredits = Number.parseFloat(document.getElementById("previousCredits").value) || 0
    const currentSGPA = Number.parseFloat(document.getElementById("currentSGPA").value) || 0
    const currentCredits = Number.parseFloat(document.getElementById("currentCredits").value) || 0

    if (previousCGPA === 0 && previousCredits === 0 && (currentSGPA === 0 || currentCredits === 0)) {
      showNotification("Please enter valid CGPA and credits information.", "warning")
      return
    }

    // Calculate total credits
    const totalCredits = previousCredits + currentCredits

    // Calculate CGPA using weighted average
    const cgpa = totalCredits > 0 ? (previousCGPA * previousCredits + currentSGPA * currentCredits) / totalCredits : 0

    // Generate credit summary HTML
    const summaryHTML = `
      <div class="credit-summary">
        <div class="summary-item">
          <div class="summary-label">Previous Credits:</div>
          <div class="summary-value">${previousCredits}</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">Current Credits:</div>
          <div class="summary-value">${currentCredits}</div>
        </div>
        <div class="summary-item total">
          <div class="summary-label">Total Credits:</div>
          <div class="summary-value">${totalCredits}</div>
        </div>
      </div>
    `

    creditSummaryEl.innerHTML = summaryHTML

    // Update progress circle
    const progressBar = document.querySelector("#cgpaResults .progress-bar")
    const circumference = 2 * Math.PI * 45 // 45 is the radius
    progressBar.style.strokeDasharray = circumference
    const offset = circumference - (cgpa / 10) * circumference

    // Animate the progress
    progressBar.style.strokeDashoffset = circumference
    setTimeout(() => {
      progressBar.style.strokeDashoffset = offset
    }, 100)

    // Set color and status based on CGPA
    let statusText, statusClass, color
    if (cgpa >= 9) {
      color = "#28a745" // Green
      statusText = "Outstanding Academic Performance!"
      statusClass = "good"
    } else if (cgpa >= 8) {
      color = "#28a745" // Green
      statusText = "Excellent Academic Standing!"
      statusClass = "good"
    } else if (cgpa >= 7) {
      color = "#17a2b8" // Blue
      statusText = "Very Good Academic Progress!"
      statusClass = "good"
    } else if (cgpa >= 6) {
      color = "#ffc107" // Yellow
      statusText = "Good Academic Standing!"
      statusClass = "warning"
    } else {
      color = "#dc3545" // Red
      statusText = "Need Academic Improvement"
      statusClass = "danger"
    }

    progressBar.style.stroke = color
    cgpaStatusEl.textContent = statusText
    cgpaStatusEl.className = `status-badge ${statusClass}`

    // Update value with animation
    animateValue(cgpaValueEl, 0, cgpa.toFixed(2), 1000)

    // Show results with animation
    cgpaResults.classList.remove("hidden")
    cgpaResults.classList.add("show")
  }

  function resetCGPAForm() {
    document.getElementById("previousCGPA").value = ""
    document.getElementById("previousCredits").value = ""
    document.getElementById("currentSGPA").value = ""
    document.getElementById("currentCredits").value = ""
    cgpaResults.classList.remove("show")

    // Add a small delay before hiding completely
    setTimeout(() => {
      cgpaResults.classList.add("hidden")
    }, 500)
  }

  // Add CSS for notifications
  const style = document.createElement("style")
  style.textContent = `
    .notification {
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      z-index: 1000;
      transform: translateX(120%);
      transition: transform 0.3s ease;
    }
    
    .notification.show {
      transform: translateX(0);
    }
    
    .notification.info {
      border-left: 4px solid #17a2b8;
    }
    
    .notification.success {
      border-left: 4px solid #28a745;
    }
    
    .notification.warning {
      border-left: 4px solid #ffc107;
    }
    
    .notification.error {
      border-left: 4px solid #dc3545;
    }
    
    .credit-chart {
      margin-top: 10px;
    }
    
    .credit-item {
      margin-bottom: 8px;
      animation: fade-in 0.5s ease forwards;
      animation-delay: calc(var(--i) * 0.1s);
    }
    
    .credit-bar {
      height: 8px;
      background: var(--primary-gradient);
      border-radius: 4px;
      margin-bottom: 4px;
      transition: width 1s ease;
    }
    
    .credit-label {
      font-size: 0.9rem;
    }
    
    .credit-summary {
      margin-top: 10px;
    }
    
    .summary-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid var(--gray);
    }
    
    .summary-item.total {
      font-weight: bold;
      border-top: 2px solid var(--primary);
      border-bottom: none;
      margin-top: 5px;
      padding-top: 10px;
    }
  `
  document.head.appendChild(style)

  // Paste Attendance Calculator
  const calculatePasteAttendanceBtn = document.getElementById("calculatePasteAttendance")
  const resetPasteAttendanceBtn = document.getElementById("resetPasteAttendance")
  const pasteAttendanceResults = document.getElementById("pasteAttendanceResults")
  const pasteAttendanceOutput = document.getElementById("pasteAttendanceOutput")

  const PA_WEIGHTS = { L: 1, T: 1, P: 0.5, S: 0.25 }
  const PA_COMP_NAMES = { L: "Lecture", T: "Tutorial", P: "Practical", S: "Skilling" }

  function paComputeOverall(components) {
    let numerator = 0
    let denominator = 0

    Object.entries(components).forEach(([type, value]) => {
      const weight = PA_WEIGHTS[type] || 1
      numerator += value.attended * weight
      denominator += value.conducted * weight
    })

    if (denominator === 0) return 0
    return Math.ceil((numerator / denominator) * 100)
  }

  function paParseAttendanceData(raw) {
    const subjects = {}
    const lines = raw.split("\n").map(line => line.trim()).filter(line => line.length > 0)

    for (const line of lines) {
      if (/^[#\-=*]/i.test(line)) continue
      if (/^\d+\s*\t?\s*sl/i.test(line)) continue

      let parts
      if (line.includes("\t")) {
        parts = line.split("\t").map(part => part.trim()).filter(Boolean)
      } else {
        parts = line.split(/\s{2,}/).map(part => part.trim()).filter(Boolean)
        if (parts.length < 5) {
          parts = line.split(/\s+/).map(part => part.trim()).filter(Boolean)
        }
      }

      if (parts.length < 5) continue

      let componentType = null
      let componentIndex = -1
      for (let i = 0; i < parts.length; i++) {
        const val = parts[i].toUpperCase()
        if (val === "L" || val === "T" || val === "P" || val === "S") {
          componentType = val
          componentIndex = i
          break
        }
      }
      if (!componentType) continue

      let courseCode = ""
      let courseName = ""
      let start = 0
      if (/^\d+$/.test(parts[0])) start = 1

      for (let i = start; i < componentIndex; i++) {
        const part = parts[i]
        if (!courseCode && /^[A-Z0-9]{2,15}$/i.test(part)) {
          courseCode = part.toUpperCase()
        } else if (courseCode && !courseName && part.length > 2) {
          courseName = part
        } else if (courseCode && courseName && part.length > 3 && !/^\d/.test(part)) {
          courseName += " " + part
        }
      }

      if (!courseCode) continue

      const numbersAfterType = []
      for (let i = componentIndex + 1; i < parts.length; i++) {
        const clean = parts[i].replace("%", "").trim()
        const value = parseInt(clean, 10)
        if (!isNaN(value) && value >= 0 && String(value) === clean) {
          numbersAfterType.push(value)
        }
      }

      let conducted = null
      let attended = null
      for (let i = 0; i < numbersAfterType.length - 1; i++) {
        const first = numbersAfterType[i]
        const second = numbersAfterType[i + 1]
        if (first > 0 && second <= first) {
          conducted = first
          attended = second
          break
        }
      }

      if (conducted === null && numbersAfterType.length >= 2) {
        conducted = numbersAfterType[0]
        attended = numbersAfterType[1]
        if (attended > conducted) {
          conducted = null
          attended = null
        }
      }

      if (conducted === null || attended === null) continue

      if (!subjects[courseCode]) {
        subjects[courseCode] = {
          courseCode,
          courseName,
          components: {}
        }
      }

      if (courseName.length > (subjects[courseCode].courseName || "").length) {
        subjects[courseCode].courseName = courseName
      }

      subjects[courseCode].components[componentType] = { conducted, attended }
    }

    Object.values(subjects).forEach(subject => {
      subject.overallPercentage = paComputeOverall(subject.components)
    })

    return subjects
  }

  function paStatusClass(pct) {
    if (pct >= 85) return "safe"
    if (pct >= 75) return "warn"
    return "danger"
  }

  function paColor(pct) {
    if (pct >= 85) return "#16a34a"
    if (pct >= 75) return "#d97706"
    return "#c41e3a"
  }

  function paBuildSubjectCard(subject, index) {
    const status = paStatusClass(subject.overallPercentage)
    const pctColor = paColor(subject.overallPercentage)

    const componentsHtml = Object.entries(subject.components)
      .sort(([a], [b]) => "LTPS".indexOf(a) - "LTPS".indexOf(b))
      .map(([type, value]) => {
        const componentPct = value.conducted > 0 ? Math.ceil((value.attended / value.conducted) * 100) : 0
        return `
          <div class="pa-comp">
            <div class="pa-comp-top">
              <span class="pa-comp-tag">${PA_COMP_NAMES[type] || type}</span>
              <span class="pa-comp-pct ${componentPct >= 75 ? "good" : "low"}">${componentPct}%</span>
            </div>
            <div style="font-size:0.78rem; color:#52525b;">${value.attended} / ${value.conducted} classes</div>
          </div>
        `
      })
      .join("")

    return `
      <div class="pa-subject-card ${status}" id="pa-card-${index}">
        <div class="pa-sc-head" onclick="togglePasteAttendanceCard(${index})">
          <div class="pa-sc-main">
            <div class="pa-sc-code">${subject.courseCode}</div>
            <div class="pa-sc-name">${subject.courseName || "-"}</div>
          </div>
          <div class="pa-sc-pct" style="color:${pctColor};">${subject.overallPercentage}%</div>
          <i class="fas fa-chevron-down" style="color:#a1a1aa;"></i>
        </div>
        <div class="pa-sc-body">
          <div class="pa-components">${componentsHtml}</div>
        </div>
      </div>
    `
  }

  window.togglePasteAttendanceCard = function (index) {
    const card = document.getElementById(`pa-card-${index}`)
    if (!card) return
    card.classList.toggle("open")
  }

  function paRenderResults(subjects) {
    const list = Object.values(subjects)
    if (list.length === 0) {
      pasteAttendanceOutput.innerHTML = '<div class="pa-empty">Could not parse any subject rows. Please copy the full ERP table and try again.</div>'
      document.getElementById("paSumTotal").textContent = "0"
      document.getElementById("paSumSafe").textContent = "0"
      document.getElementById("paSumLow").textContent = "0"
      document.getElementById("paSumAvg").textContent = "0%"
      return
    }

    const safe = list.filter(subject => subject.overallPercentage >= 75).length
    const low = list.length - safe
    const avg = Math.round(list.reduce((acc, subject) => acc + subject.overallPercentage, 0) / list.length)

    document.getElementById("paSumTotal").textContent = String(list.length)
    document.getElementById("paSumSafe").textContent = String(safe)
    document.getElementById("paSumLow").textContent = String(low)
    document.getElementById("paSumAvg").textContent = `${avg}%`

    pasteAttendanceOutput.innerHTML = list.map((subject, index) => paBuildSubjectCard(subject, index)).join("")
  }

  function calculatePasteAttendance() {
    const raw = document.getElementById("attendanceData").value.trim()
    if (!raw) {
      showNotification("Please paste your attendance data first.", "warning")
      return
    }

    const btnText = calculatePasteAttendanceBtn.querySelector(".btn-content")
    const btnIcon = calculatePasteAttendanceBtn.querySelector(".btn-icon")
    calculatePasteAttendanceBtn.disabled = true
    btnText.textContent = "Calculating..."
    btnIcon.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      try {
        const subjects = paParseAttendanceData(raw)
        paRenderResults(subjects)
        pasteAttendanceResults.classList.remove("hidden")
        pasteAttendanceResults.classList.add("show")
      } catch (error) {
        showNotification("Error parsing attendance data: " + error.message, "error")
      }

      calculatePasteAttendanceBtn.disabled = false
      btnText.textContent = "Calculate Results"
      btnIcon.innerHTML = '<i class="fas fa-calculator"></i>'
    }, 450)
  }

  function resetPasteAttendanceForm() {
    document.getElementById("attendanceData").value = ""
    pasteAttendanceOutput.innerHTML = ""
    pasteAttendanceResults.classList.remove("show")
    pasteAttendanceResults.classList.add("hidden")
    document.getElementById("paSumTotal").textContent = "0"
    document.getElementById("paSumSafe").textContent = "0"
    document.getElementById("paSumLow").textContent = "0"
    document.getElementById("paSumAvg").textContent = "0%"
  }

  if (calculatePasteAttendanceBtn) calculatePasteAttendanceBtn.addEventListener("click", calculatePasteAttendance)
  if (resetPasteAttendanceBtn) resetPasteAttendanceBtn.addEventListener("click", resetPasteAttendanceForm)

  // Attendance Tracker Calculator
  const calculateTrackerBtn = document.getElementById("calculateTracker")
  const resetTrackerBtn = document.getElementById("resetTracker")
  const trackerResults = document.getElementById("trackerResults")
  const trackerAnalysisEl = document.getElementById("trackerAnalysis")
  const trackerStatusEl = document.getElementById("trackerStatus")
  const currentAttendanceValueEl = document.getElementById("currentAttendanceValue")

  calculateTrackerBtn.addEventListener("click", function () {
    // Add loading animation
    this.disabled = true
    this.querySelector(".btn-content").textContent = "Calculating..."
    this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      calculateAttendanceTracker()

      // Reset button
      this.disabled = false
      this.querySelector(".btn-content").textContent = "Calculate"
      this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-calculator"></i>'
    }, 800)
  })

  resetTrackerBtn.addEventListener("click", resetTrackerForm)

  function calculateAttendanceTracker() {
    const totalClasses = Number.parseInt(document.getElementById("totalClasses").value) || 0
    const attendedClasses = Number.parseInt(document.getElementById("attendedClasses").value) || 0
    const targetPercentage = Number.parseFloat(document.getElementById("targetPercentage").value) || 75

    if (totalClasses === 0) {
      showNotification("Please enter the total number of classes conducted.", "warning")
      return
    }

    if (attendedClasses > totalClasses) {
      showNotification("Attended classes cannot be more than total classes.", "warning")
      return
    }

    // Calculate current attendance percentage
    const currentPercentage = (attendedClasses / totalClasses) * 100

    // Calculate classes needed to reach target
    let classesNeeded = 0
    let canReachTarget = true
    let futureClasses = 0

    if (currentPercentage < targetPercentage) {
      // Need to attend more classes
      // Formula: (attendedClasses + x) / (totalClasses + x) = targetPercentage / 100
      // Solving for x: x = (targetPercentage * totalClasses - 100 * attendedClasses) / (100 - targetPercentage)
      
      classesNeeded = Math.ceil((targetPercentage * totalClasses - 100 * attendedClasses) / (100 - targetPercentage))
      
      if (classesNeeded < 0 || !isFinite(classesNeeded)) {
        canReachTarget = false
      } else {
        futureClasses = classesNeeded
      }
    }

    // Calculate how many classes can be missed
    let canMiss = 0
    if (currentPercentage >= targetPercentage) {
      // Calculate maximum classes that can be missed while maintaining target
      // Formula: (attendedClasses) / (totalClasses + x) = targetPercentage / 100
      // Solving for x: x = (100 * attendedClasses) / targetPercentage - totalClasses
      
      canMiss = Math.floor((100 * attendedClasses) / targetPercentage - totalClasses)
      if (canMiss < 0) canMiss = 0
    }

    // Build analysis
    const analysis = []
    
    analysis.push(`<li style="--i:0"><strong>Total Classes:</strong> ${totalClasses}</li>`)
    analysis.push(`<li style="--i:1"><strong>Classes Attended:</strong> ${attendedClasses}</li>`)
    analysis.push(`<li style="--i:2"><strong>Classes Missed:</strong> ${totalClasses - attendedClasses}</li>`)
    analysis.push(`<li style="--i:3"><strong>Current Attendance:</strong> ${currentPercentage.toFixed(2)}%</li>`)
    
    if (currentPercentage < targetPercentage) {
      if (canReachTarget) {
        analysis.push(`<li style="--i:4; color: #dc3545; font-weight: bold;"><i class="fas fa-exclamation-triangle"></i> <strong>Classes needed to reach ${targetPercentage}%:</strong> ${classesNeeded} consecutive classes</li>`)
        const futurePercentage = ((attendedClasses + classesNeeded) / (totalClasses + classesNeeded)) * 100
        analysis.push(`<li style="--i:5"><strong>Future attendance after attending ${classesNeeded} classes:</strong> ${futurePercentage.toFixed(2)}%</li>`)
      } else {
        analysis.push(`<li style="--i:4; color: #dc3545; font-weight: bold;"><i class="fas fa-times-circle"></i> <strong>Cannot reach ${targetPercentage}%</strong> - Target is too high!</li>`)
      }
    } else {
      analysis.push(`<li style="--i:4; color: #28a745; font-weight: bold;"><i class="fas fa-check-circle"></i> <strong>Target achieved!</strong> You have ${currentPercentage.toFixed(2)}% attendance</li>`)
      
      if (canMiss > 0) {
        analysis.push(`<li style="--i:5; color: #28a745;"><i class="fas fa-info-circle"></i> <strong>You can miss:</strong> ${canMiss} more ${canMiss === 1 ? 'class' : 'classes'} and still maintain ${targetPercentage}%</li>`)
      } else {
        analysis.push(`<li style="--i:5; color: #ffc107;"><i class="fas fa-exclamation-circle"></i> <strong>Warning:</strong> Cannot miss any more classes to maintain ${targetPercentage}%</li>`)
      }
    }

    trackerAnalysisEl.innerHTML = analysis.join("")

    // Update progress circle
    const progressBar = document.querySelector("#trackerResults .progress-bar")
    const circumference = 2 * Math.PI * 45
    progressBar.style.strokeDasharray = circumference
    const offset = circumference - (currentPercentage / 100) * circumference

    // Animate the progress
    progressBar.style.strokeDashoffset = circumference
    setTimeout(() => {
      progressBar.style.strokeDashoffset = offset
    }, 100)

    // Set color based on attendance
    let statusText, statusClass, color
    if (currentPercentage >= 75) {
      color = "#28a745"
      statusText = "Excellent Attendance!"
      statusClass = "good"
    } else if (currentPercentage >= 65) {
      color = "#ffc107"
      statusText = "Warning: Below 75%"
      statusClass = "warning"
    } else {
      color = "#dc3545"
      statusText = "Critical: Very Low Attendance"
      statusClass = "danger"
    }

    progressBar.style.stroke = color
    trackerStatusEl.textContent = statusText
    trackerStatusEl.className = `status-badge ${statusClass}`

    // Update value with animation
    animateValue(currentAttendanceValueEl, 0, currentPercentage.toFixed(2), 1000)

    // Show results with animation
    trackerResults.classList.remove("hidden")
    trackerResults.classList.add("show")
  }

  function resetTrackerForm() {
    document.getElementById("totalClasses").value = ""
    document.getElementById("attendedClasses").value = ""
    document.getElementById("targetPercentage").value = "75"
    trackerResults.classList.remove("show")

    setTimeout(() => {
      trackerResults.classList.add("hidden")
    }, 500)
  }

  // CGPA to Percentage Calculator
  const calculatePercentageBtn = document.getElementById("calculatePercentage")
  const resetPercentageBtn = document.getElementById("resetPercentage")
  const percentageResults = document.getElementById("percentageResults")
  const percentageAnalysisEl = document.getElementById("percentageAnalysis")
  const percentageStatusEl = document.getElementById("percentageStatus")
  const percentageValueEl = document.getElementById("percentageValue")

  calculatePercentageBtn.addEventListener("click", function () {
    // Add loading animation
    this.disabled = true
    this.querySelector(".btn-content").textContent = "Converting..."
    this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-spinner fa-spin"></i>'

    setTimeout(() => {
      calculateCGPAToPercentage()

      // Reset button
      this.disabled = false
      this.querySelector(".btn-content").textContent = "Convert to Percentage"
      this.querySelector(".btn-icon").innerHTML = '<i class="fas fa-exchange-alt"></i>'
    }, 800)
  })

  resetPercentageBtn.addEventListener("click", resetPercentageForm)

  function calculateCGPAToPercentage() {
    const cgpa = Number.parseFloat(document.getElementById("cgpaInput").value) || 0

    if (cgpa === 0) {
      showNotification("Please enter a valid CGPA.", "warning")
      return
    }

    if (cgpa < 0 || cgpa > 10) {
      showNotification("CGPA must be between 0 and 10.", "warning")
      return
    }

    // KLU Formula: (CGPA - 0.75) × 10
    const percentage = (cgpa - 0.75) * 10

    // Ensure percentage is not negative
    const finalPercentage = Math.max(0, percentage)

    // Build analysis
    const analysis = []
    
    analysis.push(`<li style="--i:0"><strong>Your CGPA:</strong> ${cgpa.toFixed(2)}</li>`)
    analysis.push(`<li style="--i:1"><strong>Equivalent Percentage:</strong> <span style="color: #e60000; font-size: 1.3em; font-weight: bold;">${finalPercentage.toFixed(2)}%</span></li>`)
    analysis.push(`<li style="--i:2"><strong>Conversion Method:</strong> As per university algorithm</li>`)

    percentageAnalysisEl.innerHTML = analysis.join("")

    // Update progress circle
    const progressBar = document.querySelector("#percentageResults .progress-bar")
    const circumference = 2 * Math.PI * 45
    progressBar.style.strokeDasharray = circumference
    const offset = circumference - (finalPercentage / 100) * circumference

    // Animate the progress
    progressBar.style.strokeDashoffset = circumference
    setTimeout(() => {
      progressBar.style.strokeDashoffset = offset
    }, 100)

    // Set color based on percentage
    let statusText, statusClass, color
    if (finalPercentage >= 75) {
      color = "#28a745"
      statusText = "Distinction Class!"
      statusClass = "good"
    } else if (finalPercentage >= 60) {
      color = "#17a2b8"
      statusText = "First Class"
      statusClass = "good"
    } else if (finalPercentage >= 50) {
      color = "#ffc107"
      statusText = "Second Class"
      statusClass = "warning"
    } else {
      color = "#dc3545"
      statusText = "Pass Class"
      statusClass = "danger"
    }

    progressBar.style.stroke = color
    percentageStatusEl.textContent = statusText
    percentageStatusEl.className = `status-badge ${statusClass}`

    // Update value with animation
    animateValue(percentageValueEl, 0, finalPercentage.toFixed(2), 1000)

    // Show results with animation
    percentageResults.classList.remove("hidden")
    percentageResults.classList.add("show")
  }

  function resetPercentageForm() {
    document.getElementById("cgpaInput").value = ""
    percentageResults.classList.remove("show")

    setTimeout(() => {
      percentageResults.classList.add("hidden")
    }, 500)
  }
})


document.addEventListener('DOMContentLoaded', function() {
// lecture input components
let lectureConducted = document.getElementById("lectureConducted");
let lectureAttended = document.getElementById("lectureAttended");
let lectureTcbr = document.getElementById("lectureTcbr");
let lectureInputsContainer = document.getElementById("lectureInputsContainer");



// practical input components
let practicalConducted = document.getElementById("practicalConducted");
let practicalAttended = document.getElementById("practicalAttended");
let practicalTcbr = document.getElementById("practicalTcbr");
let practicalInputsContainer = document.getElementById("practicalInputsContainer");

// skill input components
let skillConducted = document.getElementById("skillConducted");
let skillAttended = document.getElementById("skillAttended");
let skillTcbr = document.getElementById("skillTcbr");
let skillInputsContainer = document.getElementById("skillInputsContainer");

// tutorial input component 
let tutorialConducted = document.getElementById("tutorialConducted");
let tutorialAttended = document.getElementById("tutorialAttended");
let tutorialTcbr = document.getElementById("tutorialTcbr");
let tutorialInputsContainer = document.getElementById("tutorialInputsContainer");

// final error
let errorNote = document.getElementById("errorNote");

// Form 
let form = document.getElementById("form");
// Attendance Result
let result = document.getElementById("result");
let attendanceStatusEl = document.getElementById("attendanceStatus");

// lecture input correction code which corrects the error inputs.
lectureConducted.addEventListener("keyup", function(event) {
    if (!isNaN(Number(lectureConducted.value))) {
       errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            lectureConducted.value = lectureConducted.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

lectureAttended.addEventListener("keyup", function(event) {
    if (!isNaN(Number(lectureAttended.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            lectureAttended.value = lectureAttended.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});
lectureTcbr.addEventListener("keyup", function(event) {
    if (!isNaN(Number(lectureTcbr.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            lectureTcbr.value = lectureTcbr.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

// Tutorial input correction code which corrects the error inputs.
tutorialConducted.addEventListener("keyup", function(event) {
    if (!isNaN(Number(tutorialConducted.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            tutorialConducted.value = tutorialConducted.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});
tutorialAttended.addEventListener("keyup", function(event) {
    if (!isNaN(Number(tutorialAttended.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            tutorialAttended.value = tutorialAttended.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});
tutorialTcbr.addEventListener("keyup", function(event) {
    if (!isNaN(Number(tutorialTcbr.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            tutorialTcbr.value = tutorialTcbr.value.slice(0, -1);
        } else {
           errorNote.classList.add("errorNoteoff");
        }
    }
});

// practical input corrector code which corrects the error inputs.
practicalConducted.addEventListener("keyup", function(event) {
    if (!isNaN(Number(practicalConducted.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            practicalConducted.value = practicalConducted.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

practicalAttended.addEventListener("keyup", function(event) {
    if (!isNaN(Number(practicalAttended.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            practicalAttended.value = practicalAttended.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

practicalTcbr.addEventListener("keyup", function(event) {
    if (!isNaN(Number(practicalTcbr.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            practicalTcbr.value = practicalTcbr.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

// Skill input corrector code which corrects the error inputs.
skillConducted.addEventListener("keyup", function(event) {
    if (!isNaN(Number(skillConducted.value))) {
        errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            skillConducted.value = skillConducted.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

skillAttended.addEventListener("keyup", function(event) {
    if (!isNaN(Number(skillAttended.value))) {
       errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            skillAttended.value = skillAttended.value.slice(0, -1);
        } else {
            errorNote.classList.add("errorNoteoff");
        }
    }
});

skillTcbr.addEventListener("keyup", function(event) {
    if (!isNaN(Number(skillTcbr.value))) {
       errorNote.classList.add("errorNoteoff");
    } else {
        if ((isNaN(Number(event.key))) && event.key !== "Shift" && event.key !== "Backspace" && event.key !== "Enter") {
            skillTcbr.value = skillTcbr.value.slice(0, -1);
        } else {
           errorNote.classList.add("errorNoteoff");
        }
    }
});

// calculator part 
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let allNeumerator = 0;
    let alldenominator = null;
    let lectureError = false;
    let tutorialError = false;
    let skillError = false
    let practicalError = false;
    
    if (lectureConducted.value !== "" && lectureAttended.value !== "") {
        let lectureConductedValue = parseInt(lectureConducted.value);
        let lectureAttendedValue = parseInt(lectureAttended.value);
        let lTcbr = lectureTcbr.value;
        
        if (lTcbr === "") {
            lTcbr = 0
        } else {
            lTcbr = parseInt(lectureTcbr.value);
        }
        
        let lectureExactlyConducted = lectureConductedValue - lTcbr;
        if (lectureConductedValue == lTcbr){
            lectureError = true;
        }else{
             if (lectureExactlyConducted >= lectureAttendedValue){
            lectureError = false;
            }else{
                lectureError = true;
            }
        }
       
        allNeumerator = allNeumerator + lectureAttendedValue;
        
        if (alldenominator === null) {
            alldenominator = lectureExactlyConducted;
        } else {
            alldenominator = alldenominator + lectureExactlyConducted;
        }
    }

    if ((lectureConducted.value !== "" && lectureAttended.value === "" ) || ( lectureConducted.value === "" && lectureAttended.value !== "")){
        lectureError = true;   
    }
    if (tutorialConducted.value !== "" && tutorialAttended.value !== "") {
        let tutorialConductedValue = parseInt(tutorialConducted.value)
        let tutorialAttendedValue = parseInt(tutorialAttended.value)
        let tTcbr = tutorialTcbr.value
        if (tTcbr === "") {
            tTcbr = 0
        } else {
            tTcbr = parseInt(tutorialTcbr.value)
        }
       
        let tutorialExactlyConducted = tutorialConductedValue - tTcbr;
        if (tutorialConductedValue == tTcbr){
            tutorialError = true;
        }else{
             if (tutorialExactlyConducted >= tutorialAttendedValue){
                tutorialError = false;
            }else{
                tutorialError = true;
            }
        }
       
        allNeumerator = allNeumerator + (tutorialAttendedValue)
        if (alldenominator === null) {
            alldenominator = tutorialExactlyConducted;
        } else {
            alldenominator = alldenominator + tutorialExactlyConducted;
        }
    }

    if (practicalConducted.value !== "" && practicalAttended.value !== "") {
        let practicalConductedValue = parseInt(practicalConducted.value)
        let practicalAttendedValue = parseInt(practicalAttended.value)
        let pTcbr = practicalTcbr.value;
        if (pTcbr === "") {
            pTcbr = 0
        } else {
            pTcbr = parseInt(practicalTcbr.value)
        }
        
        let practicalExactlyConducted = practicalConductedValue - pTcbr;

        if (practicalConductedValue == pTcbr){
            practicalError = true;
        }else{
            if (practicalExactlyConducted >= (practicalAttendedValue)){
                practicalError = false;
            }else{
                practicalError = true;
            }
        }
        
        allNeumerator = allNeumerator + ((practicalAttendedValue) / 2)
        if (alldenominator === null) {
            alldenominator = (practicalExactlyConducted) / 2;
        } else {
            alldenominator = alldenominator + (practicalExactlyConducted) / 2;
        }
    }

    if (skillConducted.value !== "" && skillAttended.value !== "") {
        let skillConductedValue = parseInt(skillConducted.value);
        let skillAttendedValue = parseInt(skillAttended.value);
        let sTcbr = skillTcbr.value;
        if (sTcbr === "") {
            sTcbr = 0
        } else {
            sTcbr = parseInt(skillTcbr.value)
        }
        let skillExactlyConducted = skillConductedValue - sTcbr;

        if (skillConductedValue == sTcbr){
            skillError = true;
        }else{
            if (skillExactlyConducted >= skillAttendedValue){
                skillError = false;
            }else{
                skillError = true;
            }
        }
        
        allNeumerator = allNeumerator + ((skillAttendedValue) / 4)
        if (alldenominator === null) {
            alldenominator = (skillExactlyConducted) / 4;
        } else {
            alldenominator = alldenominator + (skillExactlyConducted) / 4;
        }
    }

    if ((tutorialConducted.value !== "" && tutorialAttended.value === "" ) || ( tutorialConducted.value === "" && tutorialAttended.value !== "")){
        tutorialError = true;   
    }
    if ((skillConducted.value !== "" && skillAttended.value === "" ) || ( skillConducted.value === "" && skillAttended.value !== "")){
       skillError = true;   
    }
    if ((practicalConducted.value !== "" && practicalAttended.value === "" ) || ( practicalConducted.value === "" && practicalAttended.value !== "")){
        practicalError = true;   
    }
    
    let finalResult = Math.ceil((allNeumerator / alldenominator) * 100);
    
    if (skillError || practicalError || lectureError || tutorialError){
            if(skillError){
                skillInputsContainer.style.boxShadow= "0px 0px 4px 0px #9ca3af";   
            }
            if(practicalError){
                practicalInputsContainer.style.boxShadow= "0px 0px 4px 0px #9ca3af";   
            }
            if(lectureError){
                lectureInputsContainer.style.boxShadow= "0px 0px 4px 0px #9ca3af";   
            }
            if(tutorialError){
                tutorialInputsContainer.style.boxShadow= "0px 0px 4px 0px #9ca3af";   
            }
            errorNote.classList.remove("finalError");
            result.textContent = "";
    }else{
        errorNote.classList.add("finalError");
        skillInputsContainer.style.boxShadow= "0px 0px 0px 0px #9ca3af";   
        practicalInputsContainer.style.boxShadow= "0px 0px 0px 0px #9ca3af";   
        lectureInputsContainer.style.boxShadow= "0px 0px 0px 0px #9ca3af";   
        tutorialInputsContainer.style.boxShadow= "0px 0px 0px 0px #9ca3af";   
            
        if (alldenominator !== null && alldenominator !== 0){
            if (finalResult > 84){
                result.style.color = "#008000";
                attendanceStatusEl.textContent = "Safe";
                attendanceStatusEl.className = "status-badge safe";
            }else if (finalResult > 74){
                result.style.color = "#ADFF2F";
                attendanceStatusEl.textContent = "Warning";
                attendanceStatusEl.className = "status-badge warning";
            }else{
                result.style.color = "#E62020";
                attendanceStatusEl.textContent = "Danger";
                attendanceStatusEl.className = "status-badge danger";
            }
            result.textContent = finalResult + "%";

            // get subject name
            let subjName = document.getElementById("subjectNameInput") ? document.getElementById("subjectNameInput").value : "";
            if (!subjName || subjName.trim() === "") subjName = "N/A";

            // update UI elements for KLU ONE
            document.getElementById("subjectResult").textContent = "Subject: " + subjName;
            document.getElementById("overallAttendance").textContent = "Overall Attendance: " + finalResult + "%";
            document.getElementById("attendanceValue").textContent = finalResult;

            // Update progress circle
            const progressBar = document.querySelector("#attendanceResults .progress-bar");
            if (progressBar) {
                const circumference = 2 * Math.PI * 45; // 45 is the radius
                progressBar.style.strokeDasharray = circumference;
                const offset = circumference - (finalResult / 100) * circumference;

                // Animate the progress
                progressBar.style.strokeDashoffset = circumference;
                setTimeout(() => {
                    progressBar.style.strokeDashoffset = offset;
                }, 100);

                // Set color based on attendance
                if (finalResult >= 85) {
                    progressBar.style.stroke = "#28a745"; // Green
                    attendanceStatusEl.textContent = "Safe: Good Standing";
                    attendanceStatusEl.className = "status-badge safe";
                    attendanceStatusEl.style.backgroundColor = "rgba(40, 167, 69, 0.1)";
                    attendanceStatusEl.style.color = "#28a745";
                } else if (finalResult >= 75) {
                    progressBar.style.stroke = "#ffc107"; // Yellow
                    attendanceStatusEl.textContent = "Warning: Approaching 75%";
                    attendanceStatusEl.className = "status-badge warning";
                    attendanceStatusEl.style.backgroundColor = "rgba(255, 193, 7, 0.1)";
                    attendanceStatusEl.style.color = "#ffc107";
                } else {
                    progressBar.style.stroke = "#dc3545"; // Red
                    attendanceStatusEl.textContent = "Danger: Below 75%";
                    attendanceStatusEl.className = "status-badge danger";
                    attendanceStatusEl.style.backgroundColor = "rgba(220, 53, 69, 0.1)";
                    attendanceStatusEl.style.color = "#dc3545";
                }
            }
            
            // Show results section
            document.getElementById("attendanceResults").classList.remove("hidden");
            setTimeout(() => {
                document.getElementById("attendanceResults").classList.add("show");
            }, 100);
        }
    }
});

});

// ---------------------------------------------------------------------------
// Shared form helpers: LTPS reset + inline range validation for number inputs
// ---------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('form');
  const errorNote = document.getElementById('errorNote');
  const results = document.getElementById('attendanceResults');

  if (form) {
    form.addEventListener('reset', function () {
      if (errorNote) errorNote.classList.add('finalError');
      ['lecture', 'tutorial', 'practical', 'skill'].forEach(function (name) {
        const box = document.getElementById(name + 'InputsContainer');
        if (box) box.style.boxShadow = '';
      });
      if (results) {
        results.classList.remove('show');
        results.classList.add('hidden');
      }
      form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    });
  }

  // Flag values outside an input's min/max so users see the problem before calculating
  document.addEventListener('input', function (e) {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'number' || !input.closest('.calc')) return;
    const value = input.value === '' ? null : Number(input.value);
    const min = input.min === '' ? -Infinity : Number(input.min);
    const max = input.max === '' ? Infinity : Number(input.max);
    const invalid = value !== null && (Number.isNaN(value) || value < min || value > max);
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  });
});
