import "./reset.css"
import { Container } from "./Componets/Container"
import { Aside } from "./Componets/Aside"
import { SearchInput } from "./Componets/SearchInput"
import { Main } from "./Componets/Main"
import { Typography } from "./Componets/Typography"
import { CardContainer } from "./Componets/CardContainer"

import Card, { CardBody, CardHeader } from "./Componets/Card"
import { DailyBudget } from "./Componets/DailyBudget"
import { SavingStatus } from "./Componets/SavingsStatus"
import { Transactions } from "./Componets/Transactions"
import { MyAccounts } from "./Componets/MyAccounts"

function App() {
  return (
    <Container>
      <Aside/>
      <Main>
        <SearchInput/>
        <div style={{marginTop: 40, marginBottom: 40}}>
          <Typography variant='h1'>
            Olá, Patrick
          </Typography >
          <Typography variant='body'>
            Veja como estão suas finanças hoje.
          </Typography>  
        </div>
        <CardContainer>
            <Card>
                <CardHeader>
                  Orçamento diário disponível:
                </CardHeader>
                <CardBody>
                  <DailyBudget value={200} />
                </CardBody>
            </Card>
            <Card>
                <CardHeader>
                Progresso da meta financeira
                </CardHeader>
                <CardBody>
                  <SavingStatus percent={40}/>
                </CardBody>
            </Card>
            <Card>
                <CardHeader>
                Movimentação financeira
                </CardHeader>
                <CardBody>
                  <Transactions/>
                </CardBody>
            </Card>
            <Card>
                <CardHeader>
                  Minhas contas
                </CardHeader>
                <CardBody>
                <MyAccounts/>
                </CardBody>
            </Card>
          </CardContainer>
      </Main>
    </Container>
  )
}

export default App
