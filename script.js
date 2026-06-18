let currentQ = 0;

// 回答の保存用ヘルパー関数
const saveAnswer = (id, val) => localStorage.setItem(`ans_${id}`, val);
const getAnswer = (id) => localStorage.getItem(`ans_${id}`);
const clearAll = () => localStorage.clear();

// 画面切り替え関数
function showScreen(id) {
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

// 開始処理
function startSurvey() {
    const uid = document.getElementById('user-id').value;
    if (!uid) return alert("社員番号を入力してください");
    showScreen('survey-screen');
    renderQuestion();
}

// 質問描画処理
function renderQuestion() {
    const q = surveyData.questions[currentQ];
    document.getElementById('progress').innerText = `${currentQ + 1} / 5問目`;
    document.getElementById('question-text').innerText = q.text;
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        // 現在の選択肢を選んだ状態にする（未回答ならボタン色を変えるなどの工夫も可能）
        btn.onclick = () => {
            saveAnswer(q.id, opt);
            goNext();
        };
        container.appendChild(btn);
    });
}

// 次へ移動
function goNext() {
    if (currentQ < surveyData.questions.length - 1) {
        currentQ++;
        renderQuestion();
    } else {
        showReview();
    }
}

// 前へ移動
function goPrev() {
    if (currentQ > 0) {
        currentQ--;
        renderQuestion();
    }
}

// 結果確認画面表示
function showReview() {
    showScreen('review-screen');
    const list = document.getElementById('review-list');
    list.innerHTML = surveyData.questions.map(q => 
        `<p>${q.text}<br><b>回答：${getAnswer(q.id) || "未回答"}</b></p>`
    ).join('');
}

// 送信処理
function submitSurvey() {
    alert("回答を送信しました。ご協力ありがとうございました。");
    showScreen('thanks-screen');
    clearAll();
}