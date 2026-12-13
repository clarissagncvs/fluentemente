from django.db import migrations


def diretor_para_professor(apps, schema_editor):
    Conta = apps.get_model("contas", "Conta")
    Conta.objects.filter(tipo="diretor").update(tipo="professor")


class Migration(migrations.Migration):

    dependencies = [
        ("contas", "0003_alter_conta_tipo"),
    ]

    operations = [
        migrations.RunPython(diretor_para_professor, migrations.RunPython.noop),
    ]
