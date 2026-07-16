// البيانات الأساسية
const CIA_DATA = {
    secretPassword: 'CIACOMMAND',
    dashboardCode: 'CIAABDULSAMAD',
    ranks: {
        'DIRECTOR OF CIA': ['ABDULSAMAD'],
        'DEPUTY DIRECTOR OF CIA': ['ABDULLAH ALMUHANNA'],
        'DIRECTOR OF OPERATIONS': ['WILLIAM AFTEN'],
        'DEPUTY DIRECTOR OF OPERATIONS': [],
        'General': [],
        'Major General': [],
        'Major': [],
        'Captain': [],
        'First Lieutenant': [],
        'Lieutenant': [],
        'Stagg Sergeant': [],
        'First Sergeant': [],
        'Sergeant': [],
        'Special Agent': [],
        'Agent 3': [],
        'Agent 2': [],
        'Agent 1': [],
        'Agent': [],
        'Trainee': []
    },
    submissions: []
};

// التنقل بين الصفحات
function goHome() {
    window.location.href = 'index.html';
}

function goToSubmit() {
    window.location.href = 'submit.html';
}

function goToRanks() {
    if (!isUserMember()) {
        alert('❌ عذراً، يجب أن تكون عضواً في القطاع للوصول إلى قائمة الرتب');
        return;
    }
    window.location.href = 'ranks.html';
}

function goToSecret() {
    window.location.href = 'secret.html';
}

function goDashboard() {
    window.location.href = 'dashboard.html';
}

// التحقق من عضوية المستخدم
function isUserMember() {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) return false;
    
    for (let rank in CIA_DATA.ranks) {
        if (CIA_DATA.ranks[rank].some(member => member.toLowerCase() === userEmail.toLowerCase())) {
            return true;
        }
    }
    return false;
}

// التحقق من كلمة السر للصندوق السري
function checkPassword() {
    const input = document.getElementById('passwordInput').value;
    if (input === CIA_DATA.secretPassword) {
        document.getElementById('secretContent').style.display = 'block';
        document.getElementById('passwordInput').style.borderColor = '#00ff00';
        document.getElementById('passwordInput').value = '';
        loadSecretData();
    } else {
        alert('❌ كلمة السر غير صحيحة!');
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').style.borderColor = '#ff0000';
        setTimeout(() => {
            document.getElementById('passwordInput').style.borderColor = '#00ff00';
        }, 500);
    }
}

// تحميل المحتوى السري
function loadSecretData() {
    const secretData = document.getElementById('secretData');
    secretData.innerHTML = `
        <p>🔓 تم فك القفل بنجاح...</p>
        <p>ترحيب بك في الصندوق السري للعاملين المصرح لهم</p>
        <p><strong>أخر تحديث:</strong> ${new Date().toLocaleString('ar-SA')}</p>
    `;
}

// التحقق من رمز لوحة التحكم
function checkDashboardCode() {
    const input = document.getElementById('dashboardCode').value;
    if (input === CIA_DATA.dashboardCode) {
        document.getElementById('dashboardContent').style.display = 'block';
        document.getElementById('dashboardCode').style.borderColor = '#00ff00';
        document.getElementById('dashboardCode').value = '';
        loadDashboardData();
    } else {
        alert('❌ الرمز غير صحيح!');
        document.getElementById('dashboardCode').value = '';
        document.getElementById('dashboardCode').style.borderColor = '#ff0000';
        setTimeout(() => {
            document.getElementById('dashboardCode').style.borderColor = '#00ff00';
        }, 500);
    }
}

// تحميل بيانات لوحة التحكم
function loadDashboardData() {
    loadMembersList();
    loadSubmissionsList();
}

// تحميل قائمة الأعضاء
function loadMembersList() {
    const membersList = document.getElementById('membersList');
    membersList.innerHTML = '';
    
    let hasMembers = false;
    
    for (let rank in CIA_DATA.ranks) {
        const members = CIA_DATA.ranks[rank];
        if (members.length > 0) {
            hasMembers = true;
            members.forEach(member => {
                const memberDiv = document.createElement('div');
                memberDiv.className = 'member-item';
                memberDiv.innerHTML = `
                    <span>${member} - ${rank}</span>
                    <button class="btn-delete" onclick="deleteMember('${rank}', '${member}')">🗑️ حذف</button>
                `;
                membersList.appendChild(memberDiv);
            });
        }
    }
    
    if (!hasMembers) {
        membersList.innerHTML = '<p style="color: #00ff00;">لا يوجد أعضاء حالياً</p>';
    }
}

// إضافة عضو جديد
function addMember() {
    const nameInput = document.getElementById('newMemberName');
    const rankSelect = document.getElementById('rankSelect');
    
    const name = nameInput.value.trim();
    const rank = rankSelect.value;
    
    if (!name || !rank) {
        alert('⚠️ يرجى ملء جميع الحقول');
        return;
    }
    
    if (!CIA_DATA.ranks[rank].includes(name)) {
        CIA_DATA.ranks[rank].push(name);
        nameInput.value = '';
        rankSelect.value = '';
        loadMembersList();
        alert('✅ تم إضافة العضو بنجاح!');
    } else {
        alert('⚠️ هذا العضو موجود بالفعل في هذه الرتبة!');
    }
}

// حذف عضو
function deleteMember(rank, member) {
    if (confirm(`هل تريد حذف ${member} من رتبة ${rank}؟`)) {
        const index = CIA_DATA.ranks[rank].indexOf(member);
        if (index > -1) {
            CIA_DATA.ranks[rank].splice(index, 1);
            loadMembersList();
            alert('✅ تم حذف العضو بنجاح!');
        }
    }
}

// تحميل قائمة الطلبات
function loadSubmissionsList() {
    const submissionsList = document.getElementById('submissionsList');
    submissionsList.innerHTML = '';
    
    if (CIA_DATA.submissions.length === 0) {
        submissionsList.innerHTML = '<p style="color: #00ff00;">لا توجد طلبات معلقة</p>';
        return;
    }
    
    CIA_DATA.submissions.forEach((submission, index) => {
        const submissionDiv = document.createElement('div');
        submissionDiv.className = 'submission-item';
        submissionDiv.innerHTML = `
            <div>
                <strong>${submission.fullName}</strong><br>
                ${submission.email}<br>
                <small>${submission.phone}</small>
            </div>
            <button class="btn-delete" onclick="deleteSubmission(${index})">🗑️ حذف</button>
        `;
        submissionsList.appendChild(submissionDiv);
    });
}

// حذف طلب
function deleteSubmission(index) {
    if (confirm('هل تريد حذف هذا الطلب؟')) {
        CIA_DATA.submissions.splice(index, 1);
        loadSubmissionsList();
        alert('✅ تم حذف الطلب بنجاح!');
    }
}

// معالجة تقديم النموذج
if (document.getElementById('submitForm')) {
    document.getElementById('submitForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        
        // التحقق من عدم وجود تقديم سابق من نفس البريد الإلكتروني
        const existingSubmission = CIA_DATA.submissions.find(s => s.email === email);
        if (existingSubmission) {
            alert('❌ عذراً! لقد قمت بتقديم طلب واحد فقط. يمكنك تقديم طلب واحد فقط.');
            return;
        }
        
        const submission = {
            fullName: document.getElementById('fullName').value,
            email: email,
            phone: document.getElementById('phone').value,
            experience: document.getElementById('experience').value,
            date: new Date().toLocaleString('ar-SA')
        };
        
        CIA_DATA.submissions.push(submission);
        localStorage.setItem('userEmail', email);
        
        alert('✅ تم استقبال طلبك! شكراً لتقديمك للانضمام إلى قطاع CIA');
        this.reset();
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// تحميل قائمة الرتب
if (document.getElementById('ranksList')) {
    const ranksList = document.getElementById('ranksList');
    ranksList.innerHTML = '';
    
    for (let rank in CIA_DATA.ranks) {
        const members = CIA_DATA.ranks[rank];
        const rankDiv = document.createElement('div');
        rankDiv.className = 'rank-item';
        rankDiv.innerHTML = `
            <h3>🏅 ${rank}</h3>
            <div class="rank-members">
                ${members.length > 0 ? members.join(', ') : 'لا يوجد أعضاء'}
            </div>
        `;
        ranksList.appendChild(rankDiv);
    }
}